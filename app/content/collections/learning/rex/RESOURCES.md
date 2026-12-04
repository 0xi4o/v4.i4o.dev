# Rex Resources

Read on 2026-12-04 unless a line says otherwise. The Rex docs do not state a version on the pages that I read. Rex changes fast, so read the page again before you trust a detail.

## Knowledge

- [Rex docs: What's Rex](https://www.superlogical.com/rex/docs/what-is-rex)
  The server and the apps, and the three levels: session, window, block. Use for: the mental model. Primary source for lesson 1.
- [Rex docs: The CLI](https://www.superlogical.com/rex/docs/automate/cli)
  Targets (ID, label, position, short ID), the global options, exit statuses, the `PATH` set-up. Use for: how a command finds what it acts on.
- [Rex docs: Shell Scripting](https://www.superlogical.com/rex/docs/automate/shell-scripting)
  `rex new`, `rex run`, `rex split`, `rex send`, `rex capture`, `rex wait`, with worked scripts. Use for: lesson 2 and any quick shell script.
- [Rex docs: CLI Commands reference](https://www.superlogical.com/rex/docs/reference/cli)
  Every command and flag. Long page. `rex help <command>` in the terminal gives the same facts for your installed version.
- [Rex docs: Configuration File](https://www.superlogical.com/rex/docs/customize/config)
  Where `init.lua` is, `require`, `rex config check`, `rex config reload`, what cannot run at load time. Use for: lesson 3 and each config change after it.
- [Rex docs: Keyboard Shortcuts](https://www.superlogical.com/rex/docs/customize/keyboard-shortcuts), [Key Sequences](https://www.superlogical.com/rex/docs/customize/key-sequences), [Key Modes](https://www.superlogical.com/rex/docs/customize/key-modes)
  Key syntax, `rex.bind`, `rex.unbind`, the prefix-key pattern, modes. Use for: lesson 3. Key modes are not in a lesson yet.
- [Rex docs: Mac Actions reference](https://www.superlogical.com/rex/docs/reference/mac-actions)
  The names of the app's actions and their default keys. Use for: the action name to put in a binding. The page does not give the arguments of most actions. `rex -C <client> actions` does.
- [Rex docs: Lua Scripts](https://www.superlogical.com/rex/docs/automate/lua-scripts)
  `rex do`, arguments, `rex.session`, layouts, `rex.exec`, `rex.wait`, timers. Use for: lessons 4 and 5.
- [Rex docs: Custom Actions](https://www.superlogical.com/rex/docs/customize/actions)
  `rex.action`, `ctx`, arguments, errors, the 30 second limit. Use for: lesson 6.
- [Rex docs: Custom UI](https://www.superlogical.com/rex/docs/customize/custom-ui)
  `rex.ui.pick` and `rex.ui.input`, what they return, where they can run. Use for: lessons 6 to 8.
- [Rex docs: Rex Lua API reference](https://www.superlogical.com/rex/docs/reference/lua)
  Every `rex.*` function, the Lua version (5.1), the terminal options, `rex.exec` options and result. Use for: any exact name or field.
- [Rex docs: Server API Methods reference](https://www.superlogical.com/rex/docs/reference/api)
  The arguments of each server method, such as `session.create` and `session.new_split`. Most result shapes are not on the page. `rex api describe <method>` shows both for your installed version.
- [Rex docs: Lua Events](https://www.superlogical.com/rex/docs/automate/lua-events) and [Events reference](https://www.superlogical.com/rex/docs/reference/events)
  `rex.on`, event names and fields. Not in a lesson yet.
- [Rex docs: Session Restore](https://www.superlogical.com/rex/docs/features/session-restore), [Agents](https://www.superlogical.com/rex/docs/automate/agent-skill), [Program Status Protocol](https://www.superlogical.com/rex/docs/build/program-status)
  What comes back after a restart, `rex skill setup` for Claude Code and Codex, and how a program reports its state to the tab. Not in a lesson yet.
- [git-worktree manual](https://git-scm.com/docs/git-worktree)
  `git worktree add`, `list --porcelain` and its format. Use for: lessons 7 and 8.
- [smug README](https://github.com/ivaaaan/smug)
  The YAML fields and `smug start project variable=value`. Use for: what each field of your old files meant.

## Wisdom (Communities)

- [Rex Discord](https://www.superlogical.com/rex/docs/community/discord)
  Run by Superlogical. The page asks for an email address and sends invites in waves. Use for: questions that the docs do not answer (see Gaps), and to show your launcher.
- Not asked yet: whether Ilango wants to join. Ask before the next lesson.

## Gaps

- No source read for a status line, a pomodoro timer, or a theme that matches the Catppuccin tmux theme. The app has themes (`client.theme.change`).
- The docs that I read do not say how long Rex waits between the keys of a key sequence.
- The docs that I read do not give the result fields of `session.create`, `session.list` and `session.view`, or the arguments of the `session.select` action. Lesson 5 has Ilango read them from his own server.
- The docs do not say whether `rex config reload` reads the files that `init.lua` loads with `require` again. Lesson 6 tests it.
- The docs do not say which `PATH` an action's `rex.exec` gets. Lesson 8 tests it.
- No source read yet for the Mac Settings reference, Resume Rules, Server API, remote hosts and the Community MCP.
- Nothing in this course was run in Rex by the teacher. See `NOTES.md`.
