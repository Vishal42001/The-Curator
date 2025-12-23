# The Curator 🎬

An AI-powered entertainment recommendation engine with a stunning animated UI. Get personalized movie and TV show recommendations from a database of 42,000+ titles using natural language queries.

## Features

- 🤖 **AI-Powered Recommendations**: Uses Llama 3.2 to understand natural language queries
- 🔍 **Semantic Search**: ChromaDB vector search finds the best matches
- 🎨 **Beautiful UI**: Dark theme with animated Silk shader background
- ⚡ **Smart Caching**: Instant results for repeated searches
- 💡 **Auto-Suggestions**: Intelligent search suggestions as you type
- 🎯 **3D Effects**: Interactive tilt cards with hover animations
- 📱 **Responsive**: Works on all screen sizes

## Tech Stack

### Frontend
- React + Vite
- Tailwind CSS
- Framer Motion (animations)
- Three.js + React Three Fiber (Silk shader)
- Axios

### Backend
- FastAPI
- ChromaDB (vector database)
- Ollama (local LLM - Llama 3.2)
- Sentence Transformers

## Setup

### Prerequisites
- Python 3.8+
- Node.js 16+
- Ollama with Llama 3.2 model installed

### Data Files

The CSV data files are not included in this repository due to GitHub's file size limits. You'll need to obtain the movie and TV show metadata CSV files and place them in:
- `Movies/` directory (movies_metadata.csv, movie_cast.csv, movie_crew.csv, etc.)
- `TV/` directory (tv_metadata.csv, tv_cast.csv, tv_crew.csv, etc.)

### Backend Setup

```bash
cd backend
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate
pip install -r requirements.txt

# Run data ingestion (one time)
python scripts/ingest_data.py

# Start backend server
python main.py
```

### Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

## Usage

1. Start the backend server (port 8000)
2. Start the frontend dev server (port 5173)
3. Open http://localhost:5173 in your browser
4. Type a natural language query like "dark psychological thriller" or "feel-good family movies"
5. Get instant AI-curated recommendations!

## Project Structure

```
Movies-And_TV/
├── backend/
│   ├── main.py              # FastAPI server
│   ├── master_prompt.txt    # LLM system prompt
│   ├── scripts/
│   │   └── ingest_data.py   # Data ingestion script
│   └── chroma_db/           # Vector database storage
├── frontend/
│   ├── src/
│   │   ├── App.jsx          # Main React component
│   │   ├── components/      # UI components
│   │   └── utils/           # Search cache utility
│   └── public/
└── Movies/                  # Movie metadata CSV files
```

## Features in Detail

### Search Caching
- Results cached in localStorage for 1 hour
- Up to 20 recent searches stored
- Instant retrieval for repeated queries

### Search Suggestions
- Shows previous search history
- 8 curated popular queries
- Keyboard navigation support
- Smart filtering as you type

### 3D Tilt Cards
- Mouse-tracking perspective transforms
- Smooth animations on hover
- Glassmorphic play button overlay

### Animated Background
- Custom GLSL shader (Silk effect)
- WebGL-powered animation
- Configurable colors and speed

## License

MIT

## Author

Vishal Kumar Singh
