import { useState } from 'react'

/**
 * A multiple-choice quiz with feedback after each answer. Use it for
 * retrieval practice: ask about the lesson before, not only this one.
 *
 * Authoring rule: every option in a question has the same number of words,
 * so the length of an option gives no clue. Render inside <Lesson>.
 */

export type QuizQuestion = {
  prompt: string
  options: string[]
  /** Index of the correct option. */
  answer: number
  /** One or two sentences: why the correct option is correct. */
  why: string
}

type QuizProps = {
  title?: string
  questions: QuizQuestion[]
}

export function Quiz({ title = 'Check yourself', questions }: QuizProps) {
  const [picked, setPicked] = useState<Array<number | null>>(() => questions.map(() => null))

  const answered = picked.filter((p) => p !== null).length
  const correct = picked.filter((p, i) => p === questions[i].answer).length

  function choose(question: number, option: number) {
    setPicked((prev) => (prev[question] === null ? prev.map((p, i) => (i === question ? option : p)) : prev))
  }

  return (
    <section className="tyx-box" aria-label={title}>
      <p className="tyx-label">{title}</p>
      <p style={{ color: 'var(--tyx-muted)', fontSize: '0.9rem' }}>
        Answer from memory. Do not scroll up first.
      </p>
      <ol style={{ paddingLeft: '1.25rem' }}>
        {questions.map((q, qi) => {
          const choice = picked[qi]
          const done = choice !== null
          return (
            <li key={q.prompt} style={{ marginBottom: '1.4rem' }}>
              <p style={{ marginBottom: '0.5rem' }}>{q.prompt}</p>
              <div style={{ display: 'grid', gap: '0.35rem' }}>
                {q.options.map((option, oi) => {
                  const isAnswer = oi === q.answer
                  const isChoice = oi === choice
                  let border = 'var(--tyx-rule)'
                  if (done && isAnswer) border = 'var(--tyx-good)'
                  else if (done && isChoice) border = 'var(--tyx-bad)'
                  return (
                    <button
                      key={option}
                      type="button"
                      className="tyx-button"
                      disabled={done}
                      aria-pressed={isChoice}
                      onClick={() => choose(qi, oi)}
                      style={{
                        textAlign: 'left',
                        borderColor: border,
                        borderWidth: done && (isAnswer || isChoice) ? 2 : 1,
                        cursor: done ? 'default' : 'pointer',
                      }}
                    >
                      {option}
                      {done && isAnswer ? ' — correct' : ''}
                      {done && isChoice && !isAnswer ? ' — your answer' : ''}
                    </button>
                  )
                })}
              </div>
              <p aria-live="polite" style={{ fontSize: '0.92rem', margin: '0.5rem 0 0', minHeight: '1.2rem' }}>
                {done ? q.why : ''}
              </p>
            </li>
          )
        })}
      </ol>
      <p aria-live="polite" style={{ fontFamily: 'var(--tyx-mono)', fontSize: '0.8rem' }}>
        {answered === questions.length
          ? `${correct} of ${questions.length} correct. Tell Claude which ones you missed.`
          : `${answered} of ${questions.length} answered`}
      </p>
    </section>
  )
}
