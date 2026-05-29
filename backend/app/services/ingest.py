from app.services.pdf_parser import extract_text
from app.services.chunker import chunk_text
from app.services.embed import get_embedding
from app.db.chroma import collection
import uuid

def ingest_document(pdf_path):
    
    text = extract_text(pdf_path)
    chunks = chunk_text(text)
    
    for i, chunk in enumerate(chunks):
        embedding = get_embedding(chunk)
        collection.add(
            documents=[chunk],
            embeddings=[embedding],
            ids=[str(uuid.uuid4())],
            
            metadatas=[
                {
                    "source": pdf_path.split("/")[-1],
                    "chunk_number": i
                }
            ]
        )
        
    print(f"Stored {len(chunks)} chunks")