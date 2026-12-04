/**
 * The map of Claude Managed Agents: your program on the left, the four parts
 * that Anthropic runs on the right. Pass `highlight` to draw one part in the
 * accent colour when a lesson is about that part. Render inside <Lesson>.
 */

export type Part = 'agent' | 'environment' | 'session' | 'events'

type FourPartsProps = {
  highlight?: Part
  caption?: string
}

const mono = 'var(--tyx-mono, ui-monospace, monospace)'

export function FourParts({ highlight, caption }: FourPartsProps) {
  const stroke = (part: Part) => (highlight === part ? 'var(--tyx-accent, currentColor)' : 'currentColor')
  const width = (part: Part) => (highlight === part ? 2.5 : 1.25)

  return (
    <figure style={{ margin: '1.75rem 0' }}>
      <svg
        viewBox="0 0 740 330"
        role="img"
        aria-label="Your program sends events to a session and reads an event stream back. The session uses an agent and an environment. Inside the session, the agent loop calls tools in a sandbox. Anthropic runs the agent, the environment and the session."
        style={{ width: '100%', height: 'auto', display: 'block' }}
        fill="none"
        stroke="currentColor"
      >
        <defs>
          <marker id="tyx-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
            <path d="M0 0 L10 5 L0 10 z" fill="currentColor" stroke="none" />
          </marker>
        </defs>

        {/* What Anthropic runs */}
        <rect x="290" y="15" width="440" height="300" strokeDasharray="5 5" strokeOpacity="0.5" />
        <text x="302" y="35" fontFamily={mono} fontSize="11" fill="currentColor" stroke="none" opacity="0.65">
          ANTHROPIC RUNS THIS
        </text>

        {/* Agent */}
        <rect x="310" y="50" width="190" height="70" stroke={stroke('agent')} strokeWidth={width('agent')} />
        <text x="324" y="78" fontSize="16" fontWeight="600" fill="currentColor" stroke="none">
          Agent
        </text>
        <text x="324" y="101" fontFamily={mono} fontSize="11" fill="currentColor" stroke="none" opacity="0.75">
          model, prompt, tools
        </text>

        {/* Environment */}
        <rect x="520" y="50" width="190" height="70" stroke={stroke('environment')} strokeWidth={width('environment')} />
        <text x="534" y="78" fontSize="16" fontWeight="600" fill="currentColor" stroke="none">
          Environment
        </text>
        <text x="534" y="101" fontFamily={mono} fontSize="11" fill="currentColor" stroke="none" opacity="0.75">
          rules for the sandbox
        </text>

        {/* A session uses one agent and one environment */}
        <line x1="405" y1="120" x2="405" y2="158" markerEnd="url(#tyx-arrow)" />
        <line x1="615" y1="120" x2="615" y2="158" markerEnd="url(#tyx-arrow)" />

        {/* Session */}
        <rect x="310" y="160" width="400" height="135" stroke={stroke('session')} strokeWidth={width('session')} />
        <text x="324" y="186" fontSize="16" fontWeight="600" fill="currentColor" stroke="none">
          Session
        </text>
        <text x="392" y="186" fontFamily={mono} fontSize="11" fill="currentColor" stroke="none" opacity="0.75">
          one run, with its history
        </text>

        <rect x="330" y="205" width="165" height="65" strokeOpacity="0.7" />
        <text x="344" y="233" fontSize="14" fill="currentColor" stroke="none">
          Agent loop
        </text>
        <text x="344" y="253" fontFamily={mono} fontSize="11" fill="currentColor" stroke="none" opacity="0.75">
          the model decides
        </text>

        <rect x="525" y="205" width="165" height="65" strokeOpacity="0.7" />
        <text x="539" y="233" fontSize="14" fill="currentColor" stroke="none">
          Sandbox
        </text>
        <text x="539" y="253" fontFamily={mono} fontSize="11" fill="currentColor" stroke="none" opacity="0.75">
          the tools run here
        </text>

        <line x1="497" y1="237" x2="523" y2="237" markerStart="url(#tyx-arrow)" markerEnd="url(#tyx-arrow)" />

        {/* Your program */}
        <rect x="10" y="160" width="160" height="135" />
        <text x="24" y="186" fontSize="16" fontWeight="600" fill="currentColor" stroke="none">
          Your program
        </text>
        <text x="24" y="209" fontFamily={mono} fontSize="11" fill="currentColor" stroke="none" opacity="0.75">
          sends events
        </text>
        <text x="24" y="226" fontFamily={mono} fontSize="11" fill="currentColor" stroke="none" opacity="0.75">
          reads events
        </text>

        {/* Events */}
        <line x1="170" y1="205" x2="308" y2="205" stroke={stroke('events')} strokeWidth={width('events')} markerEnd="url(#tyx-arrow)" />
        <text x="240" y="196" textAnchor="middle" fontFamily={mono} fontSize="11" fill="currentColor" stroke="none">
          user.message
        </text>
        <line x1="310" y1="255" x2="172" y2="255" stroke={stroke('events')} strokeWidth={width('events')} markerEnd="url(#tyx-arrow)" />
        <text x="240" y="274" textAnchor="middle" fontFamily={mono} fontSize="11" fill="currentColor" stroke="none">
          event stream
        </text>
      </svg>
      {caption ? (
        <figcaption style={{ fontSize: '0.9rem', color: 'var(--tyx-muted)', marginTop: '0.5rem' }}>{caption}</figcaption>
      ) : null}
    </figure>
  )
}
