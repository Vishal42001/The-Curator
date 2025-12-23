import pandas as pd
import chromadb
from chromadb.utils import embedding_functions
import os
import json

# Setup ChromaDB
client = chromadb.PersistentClient(path="./backend/chroma_db")
# Using a standard embedding function
emb_fn = embedding_functions.SentenceTransformerEmbeddingFunction(model_name="all-MiniLM-L6-v2")

collection = client.get_or_create_collection(
    name="curator_library",
    embedding_function=emb_fn
)

def create_soup(row, media_type):
    if media_type == "movie":
        title = row.get('title', '')
        overview = row.get('overview', '')
        genres = row.get('genres', '')
        cast = row.get('top_cast', '')
        director = row.get('director', '')
        keywords = row.get('keywords', '')
        soup = f"Title: {title}. Type: Movie. Overview: {overview}. Genres: {genres}. Cast: {cast}. Director: {director}. Keywords: {keywords}."
    else:
        title = row.get('name', '')
        overview = row.get('overview', '')
        genres = row.get('genres', '')
        cast = row.get('top_cast', '')
        creators = row.get('creators', '')
        keywords = row.get('keywords', '')
        soup = f"Title: {title}. Type: TV Series. Overview: {overview}. Genres: {genres}. Cast: {cast}. Creators: {creators}. Keywords: {keywords}."
    return soup.replace('|', ', ')

def ingest_csv(file_path, media_type):
    print(f"Ingesting {media_type} from {file_path}...")
    df = pd.read_csv(file_path, low_memory=False)
    
    # Fill NaNs
    df = df.fillna('')
    
    ids = []
    documents = []
    metadatas = []
    
    for idx, row in df.iterrows():
        id_val = str(row['movie_id']) if media_type == "movie" else str(row['tv_id'])
        title = row['title'] if media_type == "movie" else row['name']
        year = str(row['release_year']) if media_type == "movie" else str(row['first_air_year'])
        
        soup = create_soup(row, media_type)
        
        metadata = {
            "id": id_val,
            "title": title,
            "media_type": media_type,
            "year": year,
            "poster_url": row.get('poster_url', ''),
            "rating": str(row.get('vote_average', '0')),
        }
        
        ids.append(f"{media_type}_{id_val}")
        documents.append(soup)
        metadatas.append(metadata)
        
        # Batching to avoid memory issues
        if len(ids) >= 500:
            collection.add(
                ids=ids,
                documents=documents,
                metadatas=metadatas
            )
            print(f"Added {len(ids)} items...")
            ids, documents, metadatas = [], [], []

    # Final batch
    if ids:
        collection.add(
            ids=ids,
            documents=documents,
            metadatas=metadatas
        )
    print(f"Finished ingesting {media_type}.")

if __name__ == "__main__":
    ingest_csv("Movies/movies_metadata.csv", "movie")
    ingest_csv("TV/tv_metadata.csv", "tv")
