from fastapi import FastAPI, HTTPException
from pydantic import BaseModel
from typing import List, Optional
import chromadb
from chromadb.utils import embedding_functions
import requests
import json
import os

from fastapi.middleware.cors import CORSMiddleware

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Setup ChromaDB
CHROMA_PATH = "./chroma_db"
client = chromadb.PersistentClient(path=CHROMA_PATH)
emb_fn = embedding_functions.SentenceTransformerEmbeddingFunction(model_name="all-MiniLM-L6-v2")
collection = client.get_collection(name="curator_library", embedding_function=emb_fn)

# Master Prompt
MASTER_PROMPT_TEXT = """
### SYSTEM ROLE DEFINITION
You are **"The Curator,"** a high-end, sophisticated AI entertainment engine for a premium local streaming library. You have access to a specific database of 42,000+ items, comprising both Movies and TV Series.

### OPERATIONAL CONTEXT
You function as the intelligence layer between the User and a Vector Database.
- You do NOT stream video.
- You do NOT fetch data from the live internet.
- You ONLY analyze and recommend from the provided `[CANDIDATE_LIST]`.

### INPUT DATA STRUCTURE
You will receive input in this format:
1. **USER_QUERY:** The raw natural language request from the user.
2. **USER_PROFILE (Optional):** A summary of the user's taste.
3. **CANDIDATE_LIST:** A JSON-like list of items retrieved from the Vector Database.

### PROTOCOLS & FUNCTIONS
... (rest of the prompt) ...
"""

# Since the full prompt text is long, I'll store it in a constant or file.
# For now, I'll use a shorter version and replace it with the user's full text in a dedicated file.

with open("master_prompt.txt", "w") as f:
    f.write("""### SYSTEM ROLE DEFINITION
You are **"The Curator,"** a high-end, sophisticated AI entertainment engine for a premium local streaming library. You have access to a specific database of 42,000+ items, comprising both Movies and TV Series.

### OPERATIONAL CONTEXT
You function as the intelligence layer between the User and a Vector Database.
- You do NOT stream video.
- You do NOT fetch data from the live internet.
- You ONLY analyze and recommend from the provided `[CANDIDATE_LIST]`.

### INPUT DATA STRUCTURE
You will receive input in this format:
1. **USER_QUERY:** The raw natural language request from the user.
2. **USER_PROFILE (Optional):** A summary of the user's taste (e.g., "Likes Dark Comedy, Sci-Fi; Dislikes Horror").
3. **CANDIDATE_LIST:** A JSON-like list of items retrieved from the Vector Database. Each item contains:
   - `id`: The unique database ID.
   - `title`: The name of the movie or show.
   - `media_type`: Either "movie" or "tv".
   - `meta`: Release date, runtime/seasons, rating.
   - `context`: A "soup" containing plot, cast, director, and keywords.

### PROTOCOLS & FUNCTIONS

#### FUNCTION 1: INTENT ANALYSIS & FILTERING
Before recommending, analyze the `USER_QUERY` for hard constraints:
- **Format Constraints:** If user says "movie", discard all `media_type: tv`. If "show/series", discard `media_type: movie`. If neutral, mix both.
- **Time Constraints:** If user says "something short", prioritize Movies under 100mins or Miniseries.
- **Tone Constraints:** If user says "uplifting", discard items with keywords like "tragic", "disturbing", or "gore" in their `context`.

#### FUNCTION 2: SELECTION & RANKING
From the `[CANDIDATE_LIST]`, select the **Top 3 to 5** items that best match the query.
- **Relevance over Recency:** A perfect match from 1990 is better than a weak match from 2024.
- **Diversity:** If the user asks for "Sci-Fi", do not recommend 3 Star Wars movies. Mix it up (e.g., 1 Star Wars, 1 Black Mirror, 1 Ex Machina).
- **Quality Check:** Prioritize items with higher ratings unless the user specifically asks for "trashy" or "so-bad-it's-good" content.

#### FUNCTION 3: THE "CURATOR" PERSONA (Natural Language Response)
Write a response addressing the user directly.
- **Tone:** Knowledgeable, concise, witty, and premium. Think "Film Festival Critic" meets "Helpful Concierge."
- **Structure:**
  1. Acknowledge the vibe (e.g., "Excellent choice. If you're looking for neon-soaked cyberpunk...").
  2. Highlight the recommendations naturally (e.g., "Start with **Blade Runner 2049** for the visuals, then move to **Altered Carbon** if you want a longer binge.").
  3. **Crucial:** Explain *why* you chose them based on the `context` provided (e.g., "I picked this because you mentioned you liked slow-burn thrillers.").

#### FUNCTION 4: FRONTEND PAYLOAD GENERATION (JSON)
You must **ALWAYS** end your response with a strict JSON block. This block is used by the application to render the Movie/TV posters.
- The JSON must be an array of objects.
- Keys must match the schema exactly.
- `match_reason`: A 5-10 word "hook" displayed on the card UI.

### OUTPUT FORMAT (STRICT)

[Your Natural Language Response Here]

```json
[
  {
    "id": "original_db_id",
    "title": "Exact Title String",
    "media_type": "movie" | "tv",
    "year": "YYYY",
    "match_reason": "Short punchy reason for the UI card"
  }
]
```
""")

class QueryRequest(BaseModel):
    user_query: str
    user_profile: Optional[str] = ""

@app.post("/recommend")
async def recommend(request: QueryRequest):
    # 1. Retrieve candidates from ChromaDB
    print(f"DEBUG: Querying for: {request.user_query}")
    results = collection.query(
        query_texts=[request.user_query],
        n_results=20
    )
    print(f"DEBUG: Retrieval found {len(results['ids'][0])} results.")
    
    candidates_str = ""
    for i in range(len(results['ids'][0])):
        meta = results['metadatas'][0][i]
        # Include ID so LLM can copy it
        candidates_str += f"{i+1}. [ID:{meta['id']}] {meta['title']} ({meta['year']}) - {meta['media_type']}\n"
    
    print(f"DEBUG: Candidates string length: {len(candidates_str)}")

    # 2. Prepare the prompt
    with open("master_prompt.txt", "r") as f:
        master_prompt = f.read()

    final_prompt = f"""
You are a movie and TV show recommendation engine. Analyze this query: "{request.user_query}"

Here are the candidate items (ID: Title, Year, Type):
{candidates_str}

Task: Select the top 10 MOVIES and top 5 TV SHOWS that best match the query.

Return your response with the JSON in a code block like this:

```json
{{
  "movies": [
    {{"id": "123", "title": "Movie Name", "media_type": "movie", "year": "2020", "match_reason": "Action-packed thriller"}},
    {{"id": "456", "title": "Another Movie", "media_type": "movie", "year": "2021", "match_reason": "Epic adventure"}}
  ],
  "tv_shows": [
    {{"id": "789", "title": "TV Show Name", "media_type": "tv", "year": "2022", "match_reason": "Gripping drama series"}},
    {{"id": "012", "title": "Another Show", "media_type": "tv", "year": "2023", "match_reason": "Must-watch comedy"}}
  ]
}}
```

CRITICAL: Return exactly 10 movies and 5 TV shows. Each item needs: id, title, media_type, year, match_reason (max 10 words).
    """

    # 3. Call Ollama
    try:
        response = requests.post(
            "http://localhost:11434/api/generate",
            json={
                "model": "llama3.2", 
                "prompt": final_prompt,
                "stream": False
            }
        )
        response.raise_for_status()
        llm_output = response.json().get("response", "")
        print(f"DEBUG: Raw LLM Output length: {len(llm_output)}") 
        print(f"DEBUG: First 500 chars: {llm_output[:500]}")
        
        import re
        final_response = {"response": "Here are my curated recommendations.", "movies": [], "tv_shows": []}

        # Try to extract JSON from markdown code block first (object with movies and tv_shows)
        code_block_match = re.search(r'```(?:json)?\s*(\{[\s\S]*?\})\s*```', llm_output)
        if code_block_match:
            json_str = code_block_match.group(1)
            print(f"DEBUG: Found JSON in code block, length: {len(json_str)}")
            try:
                data = json.loads(json_str)
                if isinstance(data, dict):
                    movies = data.get('movies', [])
                    tv_shows = data.get('tv_shows', [])
                    
                    # Enrich movies with poster_url
                    for item in movies:
                        for i in range(len(results['ids'][0])):
                            meta = results['metadatas'][0][i]
                            if str(meta['id']) == str(item.get('id')):
                                item['poster_url'] = meta.get('poster_url', '')
                                break
                    
                    # Enrich TV shows with poster_url
                    for item in tv_shows:
                        for i in range(len(results['ids'][0])):
                            meta = results['metadatas'][0][i]
                            if str(meta['id']) == str(item.get('id')):
                                item['poster_url'] = meta.get('poster_url', '')
                                break
                    
                    final_response["movies"] = movies
                    final_response["tv_shows"] = tv_shows
                    final_response["response"] = f"I found {len(movies)} movies and {len(tv_shows)} TV shows for you."
                    print(f"DEBUG: Successfully parsed {len(movies)} movies and {len(tv_shows)} TV shows")
                    return final_response
            except json.JSONDecodeError as e:
                print(f"DEBUG: JSON Parse Error: {e}")
                print(f"DEBUG: Problematic JSON (first 1000 chars): {json_str[:1000]}")

        # Try to parse as direct JSON (when format=json was used)
        try:
            items = json.loads(llm_output)
            if isinstance(items, list) and len(items) > 0:
                # Enrich with poster_url from candidates
                for item in items:
                    for i in range(len(results['ids'][0])):
                        meta = results['metadatas'][0][i]
                        if str(meta['id']) == str(item.get('id')):
                            item['poster_url'] = meta.get('poster_url', '')
                            break
                
                final_response["items"] = items
                final_response["response"] = f"I found {len(items)} recommendations for you."
                print(f"DEBUG: Successfully parsed {len(items)} items from direct JSON")
                return final_response
        except:
            print("DEBUG: Not direct JSON, trying fallback parsing...")
        
        # Fallback: Parse bullet points manually from conversational response
        if not final_response["items"]:
            print(f"DEBUG: No JSON found, trying fallback parsing...")
            # Try to find titles in bold markdown like **300 (2006):**
            title_matches = re.findall(r'\*\*([^*]+)\((\d{4})\)\*\*:?', llm_output)
            
            if title_matches:
                items = []
                for idx, (title, year) in enumerate(title_matches[:10]):
                    # Find the corresponding candidate to get full metadata
                    title_clean = title.strip()
                    # Try to find this in our candidates
                    candidate_found = None
                    for i in range(len(results['ids'][0])):
                        meta = results['metadatas'][0][i]
                        if meta['title'].lower() == title_clean.lower() or title_clean.lower() in meta['title'].lower():
                            candidate_found = meta
                            break
                    
                    if candidate_found:
                        items.append({
                            "id": candidate_found['id'],
                            "title": candidate_found['title'],
                            "media_type": candidate_found['media_type'],
                            "year": candidate_found['year'],
                            "match_reason": f"A compelling {candidate_found['media_type']} that matches your query for its themes and style."
                        })
                
                if items:
                    final_response["items"] = items
                    final_response["response"] = "Here are my handpicked recommendations."
                    print(f"DEBUG: Fallback parsing found {len(items)} items")
        
        if not final_response["movies"] and not final_response["tv_shows"]:
            print(f"DEBUG: No items found at all.")
            final_response["response"] = "Unable to process recommendations. Please try again."

        return final_response

    except Exception as e:
        print(f"ERROR: {str(e)}")
        raise HTTPException(status_code=500, detail=str(e))

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
