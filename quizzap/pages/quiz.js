import { useEffect, useState } from "react"
import { useRouter } from "next/router"
import styles from "../styles/Quiz.module.css"

export default function Quiz() {
  const router = useRouter()
  const [questions, setQuestions] = useState([])
  const [current, setCurrent] = useState(0)
  const [answers, setAnswers] = useState([])

  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem("quizData"))
    if (stored) setQuestions(stored)
  }, [])

  if (!questions.length) return <p style={{ padding: 40 }}>Loading...</p>

  const handleSelect = (option) => {
    const updated = [...answers]
    updated[current] = option
    setAnswers(updated)
  }

  const nextQuestion = () => {
    if (!answers[current]) {
      alert("Please select an answer")
      return
    }

    if (current + 1 < questions.length) {
      setCurrent(current + 1)
    } else {
      localStorage.setItem("userAnswers", JSON.stringify(answers))
      router.push("/result")
    }
  }

  const q = questions[current]
  const progressPercent = ((current + 1) / questions.length) * 100

  return (
    <div className={styles.container}>
      <div className={styles.card}>
        <div className={styles.progressText}>
          Question {current + 1} of {questions.length}
        </div>

        <div className={styles.progressBar}>
          <div
            className={styles.progressFill}
            style={{ width: `${progressPercent}%` }}
          />
        </div>

        <div className={styles.question}>{q.question}</div>

        {q.options.map((opt, i) => (
          <button
            key={i}
            onClick={() => handleSelect(opt)}
            className={`${styles.option} ${
              answers[current] === opt ? styles.selected : ""
            }`}
          >
            {opt}
          </button>
        ))}

        <div className={styles.buttonContainer}>
          <button
            onClick={nextQuestion}
            className={styles.nextButton}
          >
            {current + 1 === questions.length ? "Finish Quiz" : "Next"}
          </button>
        </div>
      </div>
    </div>
  )
}