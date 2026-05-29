import { useState } from "react"

function App() {

  const [question, setQuestion] = useState("")
  const [answer, setAnswer] = useState("")
  const [loading, setLoading] = useState(false)
  const [sources, setSources] = useState([])

  const [file, setFile] = useState(null)
  const [uploadMessage, setUploadMessage] = useState("")

  async function askQuestion() {

    if (!question.trim()) return

    setAnswer("")
    setSources([])
    setLoading(true)

    const response = await fetch(
      "http://127.0.0.1:8000/ask",
      {
        method: "POST",

        headers: {
          "Content-Type": "application/json"
        },

        body: JSON.stringify({
          question: question
        })
      }
    )

    const data = await response.json()

    setAnswer(data.answer)
    setSources(data.sources)

    setLoading(false)
  }

  async function uploadPDF() {
    if (!file) return

    const formData = new FormData()
    formData.append("file", file)

    const response = await fetch(
      "http://127.0.0.1:8000/upload",
      {
        method: "POST",
        body: formData
      }
    )

    const data = await response.json()

    setUploadMessage(data.message)
  }

  return (
    <div
      style={{
        minHeight: "100vh",
        backgroundColor: "#0f172a",
        color: "white",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        padding: "20px"
      }}
    >

      <div
        style={{
          width: "800px",
          backgroundColor: "#1e293b",
          padding: "30px",
          borderRadius: "16px"
        }}
      >

        <h1
          style={{
            fontSize: "40px",
            marginBottom: "10px"
          }}
        >
          LegalAssist
        </h1>

        <p
          style={{
            color: "#94a3b8",
            marginBottom: "25px"
          }}
        >
          AI-powered legal assistant using RAG
        </p>

        <div
          style={{
            marginBottom: "25px"
          }}
        >

          <input
            type="file"

            accept=".pdf"

            onChange={(e) =>
              setFile(e.target.files[0])
            }
          />

          <br /><br />

          <button
            onClick={uploadPDF}

            style={{
              padding: "10px 20px",
              border: "none",
              borderRadius: "10px",
              backgroundColor: "#10b981",
              color: "white",
              cursor: "pointer"
            }}
          >
            Upload PDF
          </button>

          <p>{uploadMessage}</p>

        </div>

        <textarea
          rows="5"
          placeholder="Ask a legal question..."
          value={question}
          onChange={(e) => setQuestion(e.target.value)}

          style={{
            width: "100%",
            padding: "15px",
            borderRadius: "10px",
            border: "none",
            outline: "none",
            resize: "none",
            fontSize: "16px",
            backgroundColor: "#334155",
            color: "white"
          }}
        />

        <br /><br />

        <button
          onClick={askQuestion}
          disabled={loading}

          style={{
            padding: "12px 24px",
            border: "none",
            borderRadius: "10px",
            backgroundColor: "#3b82f6",
            color: "white",
            fontSize: "16px",
            cursor: "pointer",
            opacity: loading ? 0.6 : 1
          }}
        >
          Ask
        </button>

        <div
          style={{
            marginTop: "20px"
          }}
        >

          <h2>Sources</h2>

          {
            sources.map((source, index) => (

              <div
                key={index}

                style={{
                  backgroundColor: "#334155",
                  padding: "15px",
                  borderRadius: "10px",
                  marginBottom: "15px"
                }}
              >

                <h3>
                  {source.metadata?.source ?? "Unknown Document"}
                </h3>

                <p>
                  {source.text.slice(0, 300)}...
                </p>

                <p
                  style={{
                    color: "#94a3b8",
                    fontSize: "14px"
                  }}
                >
                  Chunk {source.metadata?.chunk_number ?? "Unknown"}
                </p>

              </div>
            ))
          }

        </div>

        <div
          style={{
            marginTop: "30px",
            backgroundColor: "#334155",
            padding: "20px",
            borderRadius: "12px"
          }}
        >

          <h2>Answer</h2>

          {
            loading
              ? <p>Analyzing documents and generating response...</p>
              : <p>{answer}</p>
          }

        </div>

      </div>

    </div>
  )
}

export default App