/**
 * Shared styles for every lesson and reference in this course.
 *
 * Colours come from the host page through `currentColor`, so the same
 * components work in light and dark themes. A host page can set `--accent`
 * to change the accent colour. Element rules use `:where()` so that the
 * site's own prose styles win when both apply.
 */

const css = `
:where(.tyx) {
  --tyx-rule: color-mix(in srgb, currentColor 16%, transparent);
  --tyx-soft: color-mix(in srgb, currentColor 5%, transparent);
  --tyx-muted: color-mix(in srgb, currentColor 64%, transparent);
  --tyx-accent: var(--accent, #a8431c);
  --tyx-good: color-mix(in srgb, #2f9960 78%, currentColor);
  --tyx-bad: color-mix(in srgb, #c8463a 78%, currentColor);
  --tyx-mono: ui-monospace, "SF Mono", "JetBrains Mono", Menlo, Consolas, monospace;
  max-width: 68ch;
  line-height: 1.65;
}

:where(.tyx) h2 {
  margin: 2.6em 0 0.7em;
  padding-top: 1em;
  border-top: 1px solid var(--tyx-rule);
  font-size: 1.25em;
  font-weight: 600;
  line-height: 1.25;
}
:where(.tyx) h3 { margin: 1.8em 0 0.5em; font-size: 1.05em; font-weight: 600; }
:where(.tyx) p { margin: 0.9em 0; }
:where(.tyx) a { color: inherit; text-decoration-color: var(--tyx-accent); text-underline-offset: 0.18em; }

:where(.tyx) table { width: 100%; border-collapse: collapse; margin: 1.2em 0; font-size: 0.94em; }
:where(.tyx) th {
  padding: 0.5em 0.9em 0.5em 0;
  border-bottom: 1px solid currentColor;
  text-align: left;
  font: 600 0.74em/1.4 var(--tyx-mono);
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--tyx-muted);
}
:where(.tyx) td { padding: 0.55em 0.9em 0.55em 0; border-bottom: 1px solid var(--tyx-rule); vertical-align: top; }

:where(.tyx) pre {
  margin: 1em 0;
  padding: 0.95em 1.1em;
  overflow-x: auto;
  border: 1px solid var(--tyx-rule);
  border-radius: 2px;
  background: var(--tyx-soft);
  font: 0.86em/1.6 var(--tyx-mono);
  tab-size: 4;
}
:where(.tyx) :not(pre) > code {
  padding: 0.08em 0.32em;
  border-radius: 2px;
  background: var(--tyx-soft);
  font: 0.9em var(--tyx-mono);
}

.tyx-label {
  display: block;
  margin-bottom: 0.5em;
  font: 600 0.72em/1.4 var(--tyx-mono);
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: var(--tyx-muted);
}

.tyx-lede { font-size: 1.12em; line-height: 1.55; }
.tyx-meta { margin: 0.4em 0 1.8em; font: 0.8em/1.5 var(--tyx-mono); color: var(--tyx-muted); }
.tyx-meta p { margin: 0; }

.tyx-callout { margin: 1.5em 0; padding: 0.15em 0 0.15em 1.1em; border-left: 2px solid var(--tyx-rule); }
.tyx-callout[data-kind="mission"] { border-left-color: var(--tyx-accent); }
.tyx-callout[data-kind="mission"] .tyx-label { color: var(--tyx-accent); }
.tyx-callout[data-kind="warning"] { border-left-color: var(--tyx-bad); }
.tyx-callout[data-kind="warning"] .tyx-label { color: var(--tyx-bad); }
.tyx-callout > :last-child { margin-bottom: 0; }

.tyx-flow { display: flex; align-items: stretch; gap: 0.5em; margin: 1.6em 0; padding: 0; list-style: none; }
.tyx-flow li { display: flex; flex: 1 1 0; min-width: 0; align-items: stretch; gap: 0.5em; margin: 0; }
.tyx-flow li:last-child { flex-grow: 1.12; }
.tyx-flow-box { flex: 1; padding: 0.8em 0.9em; border: 1px solid var(--tyx-rule); border-top: 2px solid currentColor; }
.tyx-flow-box strong { display: block; font-weight: 600; }
.tyx-flow-box code { display: block; margin: 0.4em 0; padding: 0; background: none; font: 0.76em/1.45 var(--tyx-mono); overflow-wrap: anywhere; }
.tyx-flow-box span { display: block; font-size: 0.86em; line-height: 1.45; color: var(--tyx-muted); }
.tyx-flow-arrow { align-self: center; font-family: var(--tyx-mono); color: var(--tyx-muted); }
@media (max-width: 40em) {
  .tyx-flow, .tyx-flow li { flex-direction: column; }
  .tyx-flow-arrow { transform: rotate(90deg); }
}

.tyx-step { margin: 1.6em 0; padding-left: 2.6em; position: relative; }
.tyx-step-n {
  position: absolute; left: 0; top: 0.05em;
  width: 1.9em; height: 1.9em;
  display: grid; place-items: center;
  border: 1px solid currentColor; border-radius: 50%;
  font: 600 0.8em var(--tyx-mono);
}
.tyx-step[data-done="true"] .tyx-step-n { border-color: var(--tyx-good); color: var(--tyx-good); }
.tyx-step-title { margin: 0 0 0.4em; font-size: 1em; font-weight: 600; }
.tyx-step-done { display: inline-flex; align-items: center; gap: 0.45em; margin-top: 0.3em; font: 0.78em var(--tyx-mono); color: var(--tyx-muted); cursor: pointer; }

.tyx-expect { margin: 0.8em 0; border: 1px dashed var(--tyx-rule); padding: 0.5em 0.9em; }
.tyx-expect summary { cursor: pointer; font: 600 0.74em/1.6 var(--tyx-mono); letter-spacing: 0.08em; text-transform: uppercase; color: var(--tyx-muted); }
.tyx-expect > :last-child { margin-bottom: 0.3em; }

.tyx-quiz, .tyx-recall { margin: 1.8em 0; padding: 1.1em 1.2em 1.2em; border: 1px solid var(--tyx-rule); }
.tyx-quiz-q { margin: 0 0 1.6em; padding: 0; border: 0; min-width: 0; }
.tyx-quiz-q:last-of-type { margin-bottom: 0.6em; }
.tyx-quiz-prompt { margin: 0 0 0.6em; padding: 0; font-weight: 600; }
.tyx-quiz-options { display: grid; gap: 0.4em; }
.tyx-btn, .tyx-quiz-option {
  appearance: none;
  padding: 0.5em 0.8em;
  border: 1px solid var(--tyx-rule);
  border-radius: 2px;
  background: transparent;
  color: inherit;
  font: 0.86em/1.4 var(--tyx-mono);
  text-align: left;
  cursor: pointer;
}
.tyx-btn:hover:not(:disabled), .tyx-quiz-option:hover:not(:disabled) { border-color: currentColor; }
.tyx-btn:focus-visible, .tyx-quiz-option:focus-visible { outline: 2px solid var(--tyx-accent); outline-offset: 2px; }
.tyx-btn:disabled { opacity: 0.45; cursor: not-allowed; }
.tyx-quiz-option:disabled { cursor: default; }
.tyx-quiz-option[data-state="right"] { border-color: var(--tyx-good); box-shadow: inset 3px 0 0 var(--tyx-good); }
.tyx-quiz-option[data-state="wrong"] { border-color: var(--tyx-bad); box-shadow: inset 3px 0 0 var(--tyx-bad); }
.tyx-quiz-option[data-state="dim"] { opacity: 0.5; }
.tyx-feedback { margin: 0.7em 0 0; font-size: 0.93em; }
.tyx-feedback b[data-ok="true"] { color: var(--tyx-good); }
.tyx-feedback b[data-ok="false"] { color: var(--tyx-bad); }
.tyx-score { display: flex; flex-wrap: wrap; align-items: center; gap: 0.9em; margin: 1.2em 0 0; padding-top: 0.9em; border-top: 1px solid var(--tyx-rule); font: 0.86em var(--tyx-mono); }

.tyx-recall textarea {
  display: block; width: 100%; box-sizing: border-box;
  margin: 0.6em 0;
  padding: 0.6em 0.75em;
  border: 1px solid var(--tyx-rule); border-radius: 2px;
  background: transparent; color: inherit;
  font: 0.9em/1.5 var(--tyx-mono);
  resize: vertical;
}
.tyx-recall textarea:focus-visible { outline: 2px solid var(--tyx-accent); outline-offset: 1px; }
.tyx-recall-answer { margin-top: 1em; padding-top: 0.9em; border-top: 1px solid var(--tyx-rule); }
.tyx-recall-grade { display: flex; flex-wrap: wrap; align-items: center; gap: 0.5em; margin-top: 0.9em; font: 0.82em var(--tyx-mono); }
.tyx-btn[aria-pressed="true"] { border-color: currentColor; box-shadow: inset 0 -2px 0 currentColor; }

.tyx-source, .tyx-ask { margin: 1.8em 0; padding: 1em 1.2em; background: var(--tyx-soft); }
.tyx-source > :last-child, .tyx-ask > :last-child { margin-bottom: 0; }
.tyx-source-title { margin: 0; font-weight: 600; }
.tyx-source-where { margin: 0.2em 0 0.6em; font: 0.8em var(--tyx-mono); color: var(--tyx-muted); }

@media print {
  :where(.tyx) { max-width: none; font-size: 10.5pt; }
  :where(.tyx) pre { white-space: pre-wrap; }
  :where(.tyx) h2, :where(.tyx) h3 { break-after: avoid; }
  :where(.tyx) table, :where(.tyx) pre, .tyx-callout, .tyx-flow { break-inside: avoid; }
  .tyx-quiz, .tyx-recall, .tyx-ask, .tyx-step-done { display: none; }
}
`;

/** Emits the shared stylesheet. `Lesson` and `Reference` include it for you. */
export function LessonStyles() {
  return <style dangerouslySetInnerHTML={{ __html: css }} />;
}
