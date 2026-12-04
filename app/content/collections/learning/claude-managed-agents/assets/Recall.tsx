import { useState } from 'react'
import type { ReactNode } from 'react'

/**
 * Free recall: the reader writes an answer from memory, then shows the model
 * answer and compares. Nothing is saved or sent. Render inside <Lesson>.
 */

type RecallProps = {
  /** What to write from memory. */
  prompt: ReactNode
  /** The model answer, shown after the reader asks for it. */
  children: ReactNode
  rows?: number
}

export function Recall({ prompt, children, rows = 5 }: RecallProps) {
  const [text, setText] = useState('')
  const [shown, setShown] = useState(false)

  return (
    <section className="tyx-box">
      <p className="tyx-label">From memory</p>
      <div>{prompt}</div>
      <textarea
        value={text}
        onChange={(event) => setText(event.target.value)}
        rows={rows}
        aria-label="Your answer from memory"
        placeholder="Write it here, or on paper. Then compare."
        style={{
          width: '100%',
          boxSizing: 'border-box',
          margin: '0.75rem 0',
          padding: '0.6rem',
          font: 'inherit',
          color: 'inherit',
          background: 'transparent',
          border: '1px solid var(--tyx-rule)',
        }}
      />
      <button type="button" className="tyx-button" onClick={() => setShown((s) => !s)} aria-expanded={shown}>
        {shown ? 'Hide the answer' : 'Show the answer'}
      </button>
      {shown ? <div style={{ marginTop: '1rem' }}>{children}</div> : null}
    </section>
  )
}
