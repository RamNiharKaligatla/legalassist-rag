# LegalAssist

## Overview

LegalAssist is a Retrieval-Augmented Generation (RAG) system that allows users to upload legal documents and query them using natural language

## Features

- PDF Upload
- Automatic Chunking
- Semantic Search
- ChromaDB Vector Storage
- Llama3-based Answer Generation
- Source Attribution

## Tech Stack

Frontend:

- React

Backend:

- FastAPI

AI:

- SentenceTransformers
- ChromaDB
- Ollama (Llama3)

## How it works

1. Upload PDF
2. Extract Text
3. Split into Chunks
4. Generate Embeddings
5. Store in ChromaDB
6. Retrieve Relevant Chunks
7. Generate grounded response
