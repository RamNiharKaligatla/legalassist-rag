from app.db.chroma import collection
from app.services.embed import get_embedding
from app.services.llm import generate_response

def ask_question(question):

    query_embedding = get_embedding(question)

    results = collection.query(
        query_embeddings=[query_embedding],
        n_results=3
    )

    documents = results["documents"][0]
    metadatas = results["metadatas"][0]

    context = "\n\n".join(documents)

    answer = generate_response(
        context,
        question
    )
    
    return {
        "answer": answer,
        "sources": [
            {
                "text": doc,
                "metadata": meta
            }

            for doc, meta in zip(
                documents,
                metadatas
            )
        ]
    }