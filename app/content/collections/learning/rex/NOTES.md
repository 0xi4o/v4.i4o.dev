# Notes

Working notes for the teacher. Not part of the published course.

## How Ilango wants to be taught

- He asked for a full course to go through step by step, built on his real smug and tmux configs. So eight lessons were written at once (2026-12-04), not one. Revise the later ones from what he reports.
- Writing: ASD-STE100 style. Plain words, active voice, one idea in each sentence, British spelling, sentence-case headings, little bold. See `About Me/writing-rules.md` in `claude-cowork-os`.
- He is fluent in Go and TypeScript. Compare Lua with those. His Lua course (Lua 5.5) is at lesson 1, so explain each piece of Lua where it is first used.
- He prefers a concept before a fix when he debugs. Lesson 6 has him find the faults in his old `actions.lua` before the answer is shown.
- Be honest about what is not verified. Say "not run" when code was not run.
- Pace: a lesson when he asks. Not confirmed for this course.
- Community: not asked yet. The Rex Discord needs an invite by email.

## What is on his machine (read 2026-12-04)

- macOS, Apple Silicon. zsh with oh-my-zsh. Rex installed since October 2026.
- `~/.config/rex/init.lua`: 0 bytes. `~/.config/rex/actions.lua`: 1,898 bytes, dated about 30 Oct 2026. It defines an action `i4o_v4` and binds `cmd+b>i`. It has a syntax error: `rex.layout.horizontal(1, term("emacsclient -t\n"),` is never closed. No file requires it. Lesson 6 uses it. The lessons tell him to rename it, not delete it.
- `~/.config/tmux/tmux.conf`: prefix `C-a`, `bind r` reload, vi copy mode with `v` and `y` (the `y` line pipes to `xclip`, a Linux leftover), base-index 1, mouse on, Catppuccin, tmux-pomodoro-plus (50/5), tmux-notify, tpm.
- `~/.config/smug`: 17 files. Same two windows (`code`: `gitty` beside `vp i`, `vp run dev`; `agents`: `claude`): `cosswork`, `kobun-io`, `v4`. Worktree files with `${dir}`: `kobun` (`${dir}-kobun`, `~/Work/kobun/${dir}/`), `watchtower` (`${dir}-watchtower`, `before_start: docker start postgres redis`), `bunko` (`bunko-${dir}`, `~/Dev/bunko/${dir}/`, same `before_start`). Old files with Linux paths and `dunstify`: `aurelius`, `herald`. Others: `bunko-app`, `docudex`, `hermes`, `i4o`, `ink`, `scribe`, `tyx`, `v3`, `vct`.
- Not known: what `gitty`, `vp`, `de`, `bunny`, `dev` are (alias, function or file). Lesson 2, step 1 has him run `type`. Do not guess in a lesson.
- Not known: the layout of his bare clones (`.bare` plus a `.git` file, or a bare repository at the root). Lesson 7, step 1 shows it.
- Not known: what he runs by hand in each new worktree. He said there is "other stuff". Lesson 8, step 4 asks him to write it down. Ask for the list.

## Checked and not checked

- Sources: the Rex docs pages in `RESOURCES.md`, read on 2026-12-04 through a fetch tool that summarises. Two reference pages (CLI Commands, Server API Methods) are too long for one read, so some parts were read by section. Exact field names were taken from more than one page where possible.
- All Lua in `solutions/` ran on Lua 5.1 (lupa) with a stand-in for the `rex` table: `keys.lua` (27 bindings, each action name is in the docs), `open.lua` for `v4` (creates, then finds on the second run), the `open_project` action for a pick, for a typed new worktree, for `project=` and `worktree=` arguments, for a cancel and for a failing `before_start`. `worktrees.lua` ran against a real bare clone with git 2.43.
- Nothing ran in Rex. The teaching session has no Rex.
- The MDX files compile with `@mdx-js/mdx` and render with `react-dom/server`. The components type-check with `tsc --strict`. His site's renderer is not tested.
- Quiz options: each question has options with the same number of words. Checked by script.

### Guesses that a lesson asks him to test

- Result of `session.create` has `session_id`; result of `session.list` has a list in `sessions` with `label` and `session_id`. Two `CHECK` lines in `launcher.lua`. Lesson 5, step 1.
- `rex.layout.horizontal` puts panes side by side. Based on the docs' two forms of one example (`rex split`, default right, and `direction = "horizontal"`). Lesson 4, steps 3 and 4.
- A script with a failed call and no check exits with status 0. Lesson 4, step 5.
- `rex new` with a label that is in use makes a second session. Lesson 2.
- `rex config reload` reads files loaded with `require` again. Lesson 6. If it does not: clear `package.loaded` for the three modules at the top of `actions.lua`.
- The Lua of a custom action runs in the server, and `rex.exec` there has the server's `PATH`. Lesson 8, step 1 (`where` action).
- `rex do open_project` from the command line can show a picker. Lesson 6 aside. May need Remote Control.
- `require` in a `rex do` script: the lessons set `package.path` by hand, so this does not depend on Rex.
- `rex config check` reports 26 bindings after lesson 3 and 27 bindings and 1 action after lesson 6.

### Known gaps in the launcher

- It does not move the app to the session. Needs the arguments of `session.select` (ask him for the line from `rex -C <label> actions`), then `rex.client.queue`.
- No `stop:`. Plan: action `close_project` that runs lines, then `rex.call("session.destroy", { session_id = ... })`.
- `main-vertical` with more than one pane is not built. None of his current files needs it.
- A worktree name with `/` is not handled.
- `find_session` matches on label only.

## Review queue (spacing)

Each lesson opens with a recall on the lessons before it, and each quiz from lesson 3 has one question from an older lesson. When he reports, add what he missed here.

- Target order (lesson 1). Asked again in lessons 2 and 3.
- `-- COMMAND` against typed input (lesson 2). Asked again in lessons 3 and 4.
- check, then reload (lesson 3). Asked again in lessons 6 and 8.
- `nil, err` (lesson 4). Asked again in lessons 5 and 6.
- Where a script runs and where an action runs (lessons 4 and 6). Asked again in lessons 7 and 8.

## Planned order

1. The map. Written.
2. A session from the command line. Written.
3. Your prefix key. Written.
4. Your first Lua script. Written.
5. One launcher for all projects. Written.
6. Open a project from a key. Written.
7. Worktrees: ask git. Written.
8. A new worktree, set up and running. Written.

Later, when he asks, and after he reports on 1 to 8:

9. Go to the session from the action; a `close_project` action for `stop:`.
10. Events: `rex.on`, a label for each pane from its directory, a note when an agent is blocked (`terminal.program_status_changed`).
11. Agents: `rex skill setup`, what Claude Code and Codex can do in Rex, session naming.
12. Session restore and resume rules. What comes back after a restart, and what does not.
13. Key modes: a resize mode. The rest of his keys.
14. The homelab as a host: a Rex server on Linux, `rex hosts`, sessions on a second machine. Out of scope in `MISSION.md` until he asks.
15. Retire tmux and smug: a checklist, and what to keep.

## Open questions for Ilango

- Is the success list in `MISSION.md` right? It is drawn from his opening message.
- What are `gitty`, `vp`, `de`, `bunny`, `dev`?
- How are the bare clones laid out, and what does he run in each new worktree?
- Does he want the old projects (`aurelius`, `herald`, `hermes`, `i4o`, `tyx`, `v3`, `bunko-app`) in `projects.lua`, or are they retired?
- Does he want to join the Rex Discord?
- Pace.

## Workspace conventions

- Same as `claude-managed-agents`: lessons, references and learning records are MDX with the standard frontmatter. Each body is inside `<Lesson>` from `assets/Lesson.tsx`. Lessons pass `win` only. References pass `kicker`, `title` and `win`.
- Components: `Lesson` (also `Aside`, `PrimarySource`, `AskYourTeacher`), `Steps`, `Quiz`, `Recall`, `Table` are copies from `claude-managed-agents/assets`, taken on 2026-12-04. One change: the `title` of `Lesson` is optional, so a lesson with no title has no empty heading. New: `PaneMap`, which draws a session as windows and panes. Its layout type has the field names of a Rex layout node (`direction`, `ratio`, `before`, `after`).
- No Markdown tables in MDX. Use `<Table>`.
- Links to other course files end in `.mdx`, as in `doom-emacs` and `claude-managed-agents`.
- `solutions/` holds the Lua files in their state at the end of lesson 8. When a lesson's code changes, change the file there and run the test again.
- `index.md` has the site's frontmatter (title, tags, createdAt, progress), same shape as the other courses.
