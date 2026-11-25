# Notes

## Preferences
- Slow burn: a lesson when Ilango asks. No plan.org, no agenda items.
- Elisp from zero. Teach each concept before it is used.
- He prefers conceptual explanations over direct fixes when debugging.
- Writing: ASD-STE100 style, British spelling, sentence-case headings, little bold.
- Visual style follows his brand: parchment, ink-blue, Charter and JetBrains Mono (`assets/Lesson.tsx`).

## Working notes
- 2026-11-21: `index.md` added, same frontmatter as `harness-engineering/index.md` (title, tags, createdAt, progress). Lua has no index.
- 2026-11-19: `~/.config/doom` is connected (granted on the second request). Access to the other course folders was refused, so components in `assets/` are new, not copied. Check import paths against his renderer.
- His config (read 2026-11-19): `config.el` 211 lines, `init.el` with about 70 modules, `packages.el` with 6 packages (catppuccin-theme, el-patch, rfc-mode, org-pandoc-import, helm-dash, astro-ts-mode). Uses eglot (`lsp +eglot +booster`), corfu, vertico, tabs (centaur-tabs), tty +osc.
- Real material for later lessons, all in `config.el`:
  - Line 179: `(add-hook 'rfc-mode-hook #'display-line-numbers-mode 'relative)` passes `'relative` as DEPTH. Used in lesson 1; fix in lesson 2.
  - `;; FIXME: this doesn't work for god knows why` above the `(after! centaur-tabs ...)` block (`SPC b ]` / `SPC b [`). Do not guess the cause. Use it as the case for the debugging lesson.
  - `ilango/refresh-agenda-files` with `advice-add`: the case for the advice lesson and the Org agenda lesson.
  - Mix of `after!` and `with-eval-after-load`, three separate eglot blocks: the case for the macros lesson.
  - `el-patch-defun rfc-mode-read-index`: an advanced read for later.
- Doom keys in lessons: state only keys checked against the core repo docs. For the others, have him confirm in the editor.
- Each lesson opens with retrieval questions from earlier lessons (spacing).

- 2026-11-21: lesson 1 expected `SPC h d d` in the `SPC h b b` search. Wrong: in his Doom it runs `embark-bindings` and showed only `edebug-*`. Corrected. He was asked to check `SPC h d d` with `SPC h k`; record the command name when he reports it.
- Lesson 3 must open with recall from lessons 1 and 2. Evaluation in a buffer (not only `SPC ;`) is still to teach.

## Planned order (revise after each lesson)
1. Ask Emacs: the help system (lesson 0001, completed by Ilango 2026-11-21)
2. Read Elisp: forms, symbols, quote, `setq` (lesson 0002, written 2026-11-21; includes the fix of line 179 with `dt)`)
3. The three config files and `doom sync`
4. Doom's macros: `after!`, `map!`, `add-hook!`, `use-package!`
5. Debugging: backtrace, `*Messages*`, sandbox, bisect
6. Write a first interactive command and bind it
Interleave from lesson 2: one five-minute evil drill per lesson (text objects, then registers and macros).
Later: Org agenda and capture, advice and hooks in depth, a first package or module.
