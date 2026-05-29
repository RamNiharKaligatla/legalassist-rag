import ollama

def generate_response(context, question):
    
    prompt = f"""
    You are LegalAssist.

    Answer the question using ONLY the provided context.

    Provide a clear and concise explanation in plain English.

    Summarize the relevant information rather than copying text directly.

    If the answer is not present in the context, say:
    "I could not find relevant information in the uploaded documents."

    Do not use external knowledge.

    CONTEXT:
    {context}

    QUESTION:
    {question}

    ANSWER:
    """
    
    response = ollama.chat(
        model="llama3",
        
        options={
            "temperature": 0
        },
        
        messages=[
            {
                "role": "user",
                "content": prompt
            }
        ]
    )
    
    return response["message"]["content"]