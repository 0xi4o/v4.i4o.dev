import type { CSSProperties, ReactNode } from "react";

/**
 * Shared styling for every lesson and reference in this course.
 * Palette: parchment, ink-blue, near-black. Type: Charter and JetBrains Mono.
 */
export const theme = {
  paper: "#f6f1e7",
  card: "#fbf8f1",
  ink: "#1c1b19",
  muted: "#6b665c",
  rule: "#d8d0c0",
  accent: "#1f3a5f",
  good: "#2f6b4f",
  bad: "#8c3b2e",
  serif: 'Charter, "Bitstream Charter", "Iowan Old Style", Georgia, serif',
  mono: '"JetBrains Mono", ui-monospace, SFMono-Regular, Menlo, monospace',
} as const;

const css: string = `
.doom-lesson { background:${theme.paper}; color:${theme.ink}; font-family:${theme.serif};
  font-size:1.06rem; line-height:1.6; max-width:42rem; margin:0 auto; padding:2.5rem 1.5rem 4rem; }
.doom-lesson h1 { font-size:2rem; line-height:1.2; font-weight:600; margin:0 0 .5rem; }
.doom-lesson h2 { font-size:1.25rem; font-weight:600; margin:2.5rem 0 .5rem;
  padding-top:1rem; border-top:1px solid ${theme.rule}; }
.doom-lesson h3 { font-size:1.05rem; font-weight:600; margin:1.5rem 0 .25rem; }
.doom-lesson a { color:${theme.accent}; text-underline-offset:2px; }
.doom-lesson code, .doom-lesson pre { font-family:${theme.mono}; font-size:.88em; }
.doom-lesson :not(pre) > code { background:${theme.card}; border:1px solid ${theme.rule};
  border-radius:3px; padding:.05em .3em; }
.doom-lesson pre { background:${theme.card}; border:1px solid ${theme.rule}; border-radius:4px;
  padding:.9rem 1rem; overflow-x:auto; line-height:1.5; }
.doom-lesson table { border-collapse:collapse; width:100%; font-size:.95em; margin:1rem 0; }
.doom-lesson th { text-align:left; font-weight:600; border-bottom:1px solid ${theme.ink}; padding:.35rem .6rem .35rem 0; }
.doom-lesson td { border-bottom:1px solid ${theme.rule}; padding:.35rem .6rem .35rem 0; vertical-align:top; }
.doom-lesson .lede { color:${theme.muted}; font-style:italic; margin:0 0 2rem; }
@media print { .doom-lesson { background:#fff; padding:0; max-width:none; } .doom-lesson h2 { break-after:avoid; }
  .doom-lesson pre, .doom-lesson table { break-inside:avoid; } }
`;

export interface LessonProps {
  /** One-sentence statement of what the reader can do after the lesson. */
  lede?: string;
  children: ReactNode;
}

export function Lesson({ lede, children }: LessonProps) {
  return (
    <article className="doom-lesson">
      <style>{css}</style>
      {lede ? <p className="lede">{lede}</p> : null}
      {children}
    </article>
  );
}

const kbdStyle: CSSProperties = {
  fontFamily: theme.mono,
  fontSize: "0.82em",
  background: theme.card,
  border: `1px solid ${theme.rule}`,
  borderBottomWidth: 2,
  borderRadius: 4,
  padding: "0.05em 0.4em",
  whiteSpace: "nowrap",
};

export interface KeysProps {
  /** A key sequence with spaces between keys, for example "SPC h k". */
  k: string;
}

/** Renders a key sequence as separate keycaps. */
export function Keys({ k }: KeysProps) {
  const parts: string[] = k.trim().split(/\s+/);
  return (
    <span style={{ whiteSpace: "nowrap" }}>
      {parts.map((part: string, i: number) => (
        <span key={i}>
          <kbd style={kbdStyle}>{part}</kbd>
          {i < parts.length - 1 ? " " : null}
        </span>
      ))}
    </span>
  );
}

export interface AsideProps {
  label: string;
  children: ReactNode;
}

/** A margin-note style block for sources, warnings and reminders. */
export function Aside({ label, children }: AsideProps) {
  return (
    <aside
      style={{
        borderLeft: `3px solid ${theme.accent}`,
        padding: "0.25rem 0 0.25rem 1rem",
        margin: "1.5rem 0",
        fontSize: "0.95em",
      }}
    >
      <div
        style={{
          fontFamily: theme.mono,
          fontSize: "0.72em",
          letterSpacing: "0.08em",
          textTransform: "uppercase",
          color: theme.accent,
          marginBottom: "0.25rem",
        }}
      >
        {label}
      </div>
      {children}
    </aside>
  );
}
