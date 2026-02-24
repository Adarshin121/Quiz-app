import { useState } from "react"
import { useRouter } from "next/router"
import styles from "../styles/Home.module.css"

export default function Home() {
  const router = useRouter()
  const [topic, setTopic] = useState("")
  const [difficulty, setDifficulty] = useState("easy")
  const [numQuestions, setNumQuestions] = useState(5)
  const [loading, setLoading] = useState(false)

  const startQuiz = async () => {
    if (!topic) {
      alert("Enter topic")
      return
    }

    setLoading(true)

    try {
      const res = await fetch("http://127.0.0.1:8000/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          topic,
          difficulty,
          num_questions: numQuestions
        })
      })

      if (!res.ok) {
        const text = await res.text()
        alert("Backend error: " + text)
        setLoading(false)
        return
      }

      const data = await res.json()

      if (!data.questions || data.questions.length === 0) {
        alert("No questions generated")
        setLoading(false)
        return
      }

      localStorage.setItem("quizData", JSON.stringify(data.questions))
      router.push("/quiz")

    } catch (error) {
      alert("Fetch failed: " + error.message)
    }

    setLoading(false)
  }

  return (
    <div className={styles.container}>
      <div className={styles.card}>
        <h1 className={styles.title}>AI Quiz Generator</h1>

        <label className={styles.label}>Topic</label>
        <input
          className={styles.input}
          placeholder="Enter topic (e.g. Python, React)"
          value={topic}
          onChange={(e) => setTopic(e.target.value)}
        />

        <label className={styles.label}>Difficulty</label>
        <select
          className={styles.select}
          value={difficulty}
          onChange={(e) => setDifficulty(e.target.value)}
        >
          <option value="easy">Easy</option>
          <option value="medium">Medium</option>
          <option value="hard">Hard</option>
        </select>

        <label className={styles.label}>Number of Questions</label>
        <input
          className={styles.input}
          type="number"
          value={numQuestions}
          min="1"
          max="10"
          onChange={(e) => setNumQuestions(Number(e.target.value))}
        />

        <button
          onClick={startQuiz}
          disabled={loading}
          className={styles.button}
        >
          {loading ? "Generating..." : "Start Quiz"}
        </button>

        
      </div>
    </div>
  )
}