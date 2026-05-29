# LegalAssist

AI-powered legal document assistant built using Retrieval-Augmented Generation (RAG).

LegalAssist allows users to upload legal PDFs and ask questions in natural language. The system retrieves the most relevant sections from the uploaded documents using semantic search and generates grounded answers using Llama3.

## Features

- Upload legal PDF documents
- Automatic text extraction and chunking
- Semantic search using SentenceTransformers
- ChromaDB vector database for retrieval
- Grounded answer generation using Llama3
- Source attribution with document and chunk information
- FastAPI backend and React frontend

## Tech Stack

Frontend:

- React
- Javascript

Backend:

- FastAPI
- Python

AI:

- SentenceTransformers
- ChromaDB
- Ollama (Llama3)

## How it works

1. User uploads a legal PDF.
2. The document is split into smaller chunks.
3. Each chunk is converted into a vector embedding.
4. Embeddings are stored in ChromaDB
5. User asks a question.
6. The query is embedded and matched against stored vectors.
7. Relevant chunks are retrieved.
8. Llama3 generates an answer using only the retrieved context.
9. Sources are displayed alongside the answer.
