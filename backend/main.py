from fastapi import FastAPI
from fastapi import UploadFile, File
from pydantic import BaseModel
from fastapi.middleware.cors import CORSMiddleware

from app.services.rag import ask_question
from app.services.ingest import ingest_document

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    
    allow_origins=["*"],
    
    allow_credentials=True,
    
    allow_methods=["*"],
    
    allow_headers=["*"]
)

class QueryRequest(BaseModel):
    question: str

@app.get("/")
def home():
    return {
        "message": "LegalAssist backend running"
    }
    
@app.post("/upload")
async def upload_pdf(
    file: UploadFile = File(...)
):
    file_path = f"documents/{file.filename}"
    
    with open(file_path, "wb") as buffer:
        content = await file.read()
        buffer.write(content)
        
    ingest_document(file_path)
    
    return {
        "message": "PDF uploaded and ingested successfully"
    }
    
@app.post("/ask")
def ask(request: QueryRequest):
    response = ask_question(
        request.question
    )
    
    return response