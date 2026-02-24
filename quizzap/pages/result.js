import { useEffect, useState } from "react"
import { useRouter } from "next/router"
import styles from "../styles/Result.module.css"

export default function Result() {
  const router = useRouter()
  const [questions, setQuestions] = useState([])
  const [answers, setAnswers] = useState([])
  const [score, setScore] = useState(0)

  useEffect(() => {
    const q = JSON.parse(localStorage.getItem("quizData"))
    const a = JSON.parse(localStorage.getItem("userAnswers"))

    if (q && a) {
      setQuestions(q)
      setAnswers(a)

      let s = 0
      q.forEach((item, i) => {
        if (item.answer === a[i]) s++
      })
      setScore(s)
    }
  }, [])

  const percentage =
    questions.length > 0
      ? Math.round((score / questions.length) * 100)
      : 0

  return (
    <div className={styles.container}>
      <div className={styles.card}>
        <h1 className={styles.title}>Quiz Result</h1>

        <div className={styles.scoreBox}>
          <h2 className={styles.scoreText}>
            {score} / {questions.length}
          </h2>
          <p className={styles.percentage}>{percentage}% Score</p>
        </div>

        <div className={styles.progressBar}>
          <div
            className={styles.progressFill}
            style={{ width: `${percentage}%` }}
          />
        </div>

        <div style={{ marginTop: 30 }}>
          {questions.map((q, i) => {
            const isCorrect = q.answer === answers[i]

            return (
              <div
                key={i}
                className={`${styles.questionCard} ${
                  isCorrect ? styles.correct : styles.incorrect
                }`}
              >
                <h3>{q.question}</h3>

                <p>
                  <strong>Your Answer: </strong>
                  {answers[i] || "Not Answered"}
                </p>

                {!isCorrect && (
                  <p>
                    <strong>Correct Answer: </strong>
                    {q.answer}
                  </p>
                )}
              </div>
            )
          })}
        </div>

        <button
          onClick={() => router.push("/")}
          className={styles.button}
        >
          Retake Quiz
        </button>
      </div>
    </div>
  )
}