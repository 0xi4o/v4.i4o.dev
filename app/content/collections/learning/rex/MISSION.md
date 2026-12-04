# Mission: Rex

## Why
My terminal work runs on Ghostty, tmux and smug. Each new project needs a new smug YAML file. Projects that I keep as a bare clone with worktrees need custom variables, and then more commands that I run by hand in each worktree. I want Rex and Lua to do all of that, so that I open a project, or a new worktree of it, with one key.

## Success looks like
- I can explain what Rex is, name each part of my screen in Rex terms, and reach any part from the `rex` command line.
- My tmux prefix key and the bindings I use each day work in Rex, from an `init.lua` that I wrote.
- One Lua table holds all my projects. A new project is a few lines in that table, not a new file.
- For a worktree project, I pick the worktree from a list that git gives. I do not type `dir=`.
- I type a new name, and Rex makes the worktree, runs its set-up, starts its services and opens its session.
- I no longer start tmux or smug for daily work.

## Constraints
- Setup: macOS on Apple Silicon. Rex for Mac has been installed since October 2026. `~/.config/rex/init.lua` is empty, and `actions.lua` beside it is a draft that does not load.
- My smug files in `~/.config/smug` and my `~/.config/tmux/tmux.conf` are the material for the lessons.
- Rex runs Lua 5.1. My Lua course uses Lua 5.5 and is at lesson 1. Each lesson explains the Lua that it uses.
- A lesson when I ask. No schedule. DSA, homelab and the other courses are live.
- Each lesson is practised in the real Rex app, on my real projects.

## Out of scope
- Rex servers on other machines (the homelab, SSH, Tailscale) and Rex for iOS. Later, if I ask.
- The Server API from other languages, block plugins, and the Program Status and Program Resume protocols as a developer.
- A rewrite of my shell config, or a move away from zsh.
