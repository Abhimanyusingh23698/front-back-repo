import React, { useState } from 'react'
import axios from 'axios'

const App = () => {
  const [message, setMessage] = useState("")
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")

  const fetchMessage = async () => {
    try {
      setLoading(true)
      setError("")

      const res = await axios.get("/api/hello")
      setMessage(res.data.message)

    } catch (err) {
      setError("Failed to fetch data")
      console.log(err)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div>
      <h1>This is testing integration app</h1>
      <p>This is to connect frontend to backend</p>

      <button onClick={fetchMessage} disabled={loading}>
        {loading ? "Loading..." : "Fetch message"}
      </button>

      {message && <p>{message}</p>}
      {error && <p style={{ color: "red" }}>{error}</p>}
    </div>
  )
}

export default App
