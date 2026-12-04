import type { ReactNode } from "react";

/**
 * Shared page frame and styles for every lesson and reference sheet in this
 * course. Wrap the whole MDX body in <Lesson>. The other components in
 * ./assets use the class names and CSS variables defined here, so they must
 * be rendered inside a <Lesson>.
 *
 * Colours come from the page (currentColor) unless the site sets the
 * --tyx-* variables. The components therefore work in light and dark themes.
 */

const css = `
.tyx-lesson {
  --tyx-accent: var(--tyx-accent-colour, #1f3a5f);
  --tyx-rule: color-mix(in srgb, currentColor 18%, transparent);
  --tyx-soft: color-mix(in srgb, currentColor 5%, transparent);
  --tyx-muted: color-mix(in srgb, currentColor 62%, transparent);
  --tyx-good: #2f6b45;
  --tyx-bad: #9a3324;
  --tyx-mono: 'JetBrains Mono', ui-monospace, 'SF Mono', Menlo, monospace;
  line-height: 1.6;
}
@media (prefers-color-scheme: dark) {
  .tyx-lesson {
    --tyx-accent: var(--tyx-accent-colour, #9db8dc);
    --tyx-good: #86c79d;
    --tyx-bad: #e89a8c;
  }
}
.tyx-lesson > header.tyx-head {
  border-bottom: 1px solid var(--tyx-rule);
  margin-bottom: 2rem;
  padding-bottom: 1rem;
}
.tyx-kicker {
  font-family: var(--tyx-mono);
  font-size: 0.75rem;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--tyx-muted);
  margin: 0 0 0.25rem;
}
.tyx-win {
  font-size: 1.1rem;
  margin: 0.5rem 0 0;
}
.tyx-lesson table {
  border-collapse: collapse;
  width: 100%;
  font-size: 0.95rem;
  margin: 1.25rem 0;
}
.tyx-lesson th,
.tyx-lesson td {
  text-align: left;
  vertical-align: top;
  padding: 0.45rem 0.75rem 0.45rem 0;
  border-bottom: 1px solid var(--tyx-rule);
}
.tyx-lesson th {
  font-family: var(--tyx-mono);
  font-size: 0.75rem;
  font-weight: 500;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: var(--tyx-muted);
}
.tyx-lesson pre {
  font-family: var(--tyx-mono);
  font-size: 0.85rem;
  line-height: 1.5;
  overflow-x: auto;
  padding: 0.9rem 1rem;
  background: var(--tyx-soft);
  border-left: 2px solid var(--tyx-rule);
}
.tyx-lesson :not(pre) > code {
  font-family: var(--tyx-mono);
  font-size: 0.88em;
}
.tyx-box {
  border: 1px solid var(--tyx-rule);
  padding: 1rem 1.15rem;
  margin: 1.5rem 0;
}
.tyx-box > :first-child { margin-top: 0; }
.tyx-box > :last-child { margin-bottom: 0; }
.tyx-label {
  font-family: var(--tyx-mono);
  font-size: 0.72rem;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--tyx-accent);
  margin: 0 0 0.5rem;
}
.tyx-aside {
  border-left: 2px solid var(--tyx-accent);
  padding: 0.1rem 0 0.1rem 1rem;
  margin: 1.5rem 0;
  color: var(--tyx-muted);
  font-size: 0.95rem;
}
.tyx-button {
  font: inherit;
  font-family: var(--tyx-mono);
  font-size: 0.8rem;
  color: inherit;
  background: transparent;
  border: 1px solid var(--tyx-rule);
  padding: 0.4rem 0.8rem;
  cursor: pointer;
}
.tyx-button:hover { border-color: var(--tyx-accent); }
.tyx-button:focus-visible { outline: 2px solid var(--tyx-accent); outline-offset: 2px; }
@media print {
  .tyx-lesson { max-width: none; }
  .tyx-button { display: none; }
  .tyx-box, .tyx-lesson pre, .tyx-lesson tr { break-inside: avoid; }
}
`;

type LessonProps = {
	/** Small line above the title, for example "Lesson 1" or "Reference". */
	kicker?: string;
	/** The one thing the reader can do at the end. Shown under the title. */
	win?: ReactNode;
	/** Optional. Leave it out when the site shows the title from the frontmatter. */
	title?: string;
	children: ReactNode;
};

export function Lesson({ kicker, title, win, children }: LessonProps) {
	return (
		<article className="tyx-lesson">
			<style>{css}</style>
			<header className="tyx-head">
				{kicker ? <p className="tyx-kicker">{kicker}</p> : null}
				{title ? <h1>{title}</h1> : null}
				{win ? <p className="tyx-win">{win}</p> : null}
			</header>
			{children}
		</article>
	);
}

/** A short side remark: a caution, a limit, or a thing that is not verified. */
export function Aside({
	label,
	children,
}: {
	label?: string;
	children: ReactNode;
}) {
	return (
		<aside className="tyx-aside">
			{label ? <p className="tyx-label">{label}</p> : null}
			{children}
		</aside>
	);
}

/** The one source to read or watch for this lesson. */
export function PrimarySource({
	href,
	title,
	children,
}: {
	href: string;
	title: string;
	children?: ReactNode;
}) {
	return (
		<section className="tyx-box">
			<p className="tyx-label">Primary source</p>
			<p>
				<a href={href}>{title}</a>
			</p>
			{children}
		</section>
	);
}

/** The reminder that the reader can ask the teacher. Put it near the end of every lesson. */
export function AskYourTeacher({ children }: { children?: ReactNode }) {
	return (
		<section className="tyx-box">
			<p className="tyx-label">Stuck, or curious?</p>
			{children ?? (
				<p>
					Ask Claude. Paste the output or the error and say what you expected. A
					follow-up question is part of the lesson, and it tells Claude what to
					teach next.
				</p>
			)}
		</section>
	);
}
