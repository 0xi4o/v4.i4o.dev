import type { ReactNode } from 'react'

/**
 * A plain data table. Use it in place of a Markdown table, because Markdown
 * tables need a plugin (remark-gfm) that the renderer may not have.
 *
 * A cell is a string or any React node. In a string, text between backticks
 * becomes inline code. Render inside <Lesson>.
 *
 *   <Table
 *     head={['Part', 'What it is']}
 *     rows={[['Agent', 'The model, the system prompt and the `tools`.']]}
 *   />
 */

type Cell = ReactNode

type TableProps = {
  head: string[]
  rows: Cell[][]
  caption?: string
}

function withCode(cell: Cell): ReactNode {
  if (typeof cell !== 'string') return cell
  return cell.split('`').map((piece, index) => (index % 2 === 1 ? <code key={index}>{piece}</code> : piece))
}

export function Table({ head, rows, caption }: TableProps) {
  return (
    <div style={{ overflowX: 'auto' }}>
      <table>
        {caption ? (
          <caption style={{ captionSide: 'bottom', textAlign: 'left', fontSize: '0.9rem', paddingTop: '0.5rem' }}>
            {caption}
          </caption>
        ) : null}
        <thead>
          <tr>
            {head.map((label) => (
              <th key={label} scope="col">
                {label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, rowIndex) => (
            <tr key={rowIndex}>
              {row.map((cell, cellIndex) => (
                <td key={cellIndex}>{withCode(cell)}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
