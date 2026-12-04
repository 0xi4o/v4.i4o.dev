import type { ReactNode } from 'react'

/**
 * Draws a session as its windows, and each window as its panes.
 * Use it to show what a smug file, a set of CLI commands or a Lua layout makes.
 *
 * A layout is the text of one pane, or a split. The split has the same field
 * names as a Rex layout node: direction, ratio, before, after.
 *   horizontal: `before` is on the left, `after` is on the right.
 *   vertical:   `before` is on top, `after` is below.
 *   ratio:      the share of `before`, from 0 to 1. Default 0.5.
 *
 *   <PaneMap
 *     session="i4o-v4"
 *     windows={[
 *       { label: 'code', layout: { direction: 'horizontal', before: 'gitty', after: 'vp i\nvp run dev' } },
 *       { label: 'agents', layout: 'claude' },
 *     ]}
 *   />
 *
 * Render inside <Lesson>.
 */

export type PaneLayout =
  | string
  | {
      direction: 'horizontal' | 'vertical'
      ratio?: number
      before: PaneLayout
      after: PaneLayout
    }

export type PaneMapWindow = {
  label: string
  layout: PaneLayout
}

type PaneMapProps = {
  /** The session label. Leave it out to draw windows only. */
  session?: string
  windows: PaneMapWindow[]
  caption?: ReactNode
}

function Pane({ layout }: { layout: PaneLayout }) {
  if (typeof layout === 'string') {
    return (
      <div
        style={{
          flex: 1,
          minWidth: 0,
          minHeight: '2.6rem',
          padding: '0.4rem 0.55rem',
          border: '1px solid var(--tyx-rule)',
          fontFamily: 'var(--tyx-mono)',
          fontSize: '0.78rem',
          lineHeight: 1.45,
          whiteSpace: 'pre-wrap',
          overflowWrap: 'anywhere',
        }}
      >
        {layout === '' ? <span style={{ color: 'var(--tyx-muted)' }}>shell</span> : layout}
      </div>
    )
  }

  const ratio = layout.ratio ?? 0.5
  return (
    <div
      style={{
        flex: 1,
        minWidth: 0,
        display: 'flex',
        flexDirection: layout.direction === 'horizontal' ? 'row' : 'column',
        gap: '0.3rem',
      }}
    >
      <div style={{ flex: ratio, minWidth: 0, display: 'flex' }}>
        <Pane layout={layout.before} />
      </div>
      <div style={{ flex: 1 - ratio, minWidth: 0, display: 'flex' }}>
        <Pane layout={layout.after} />
      </div>
    </div>
  )
}

export function PaneMap({ session, windows, caption }: PaneMapProps) {
  return (
    <figure className="tyx-box" style={{ marginLeft: 0, marginRight: 0 }}>
      {session ? <p className="tyx-label">session: {session}</p> : null}
      <div style={{ display: 'grid', gap: '0.9rem' }}>
        {windows.map((window, index) => (
          <div key={`${window.label}-${index}`}>
            <p
              style={{
                fontFamily: 'var(--tyx-mono)',
                fontSize: '0.72rem',
                color: 'var(--tyx-muted)',
                margin: '0 0 0.3rem',
              }}
            >
              window {index + 1}: {window.label}
            </p>
            <div style={{ display: 'flex', minHeight: '4.5rem' }}>
              <Pane layout={window.layout} />
            </div>
          </div>
        ))}
      </div>
      {caption ? (
        <figcaption style={{ fontSize: '0.9rem', color: 'var(--tyx-muted)', marginTop: '0.8rem' }}>
          {caption}
        </figcaption>
      ) : null}
    </figure>
  )
}
