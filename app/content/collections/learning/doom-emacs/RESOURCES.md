# Doom Emacs Resources

Checked on 2026-11-19 unless a line says otherwise.

## Knowledge

- [Doom docs: Getting Started](https://github.com/doomemacs/core/blob/master/docs/getting_started.org)
  The maintained guide, now in the `doomemacs/core` repo. Use for: `bin/doom` commands, the three config files, the config macros, and the Troubleshoot section (help keys, backtraces, the sandbox, bisecting).
- [Doom docs: index](https://github.com/doomemacs/core/blob/master/docs/index.org), [FAQ](https://github.com/doomemacs/core/blob/master/docs/faq.org), [Modules](https://github.com/doomemacs/core/blob/master/docs/modules.org)
  The same docs open inside Doom with `SPC h d h`. Use for: module flags and design decisions.
- [Doom: Discourse archive index (Henrik Lissner's gists)](https://gist.github.com/hlissner/6a28768a99ef0e06675ac7e8e4ec7d6c)
  Guides saved from the retired Discourse. Use for: the troubleshooting guide, how to rebind keys, config anti-patterns, common errors. Temporary home. Some pages are marked unedited.
- [GNU Emacs manual: Help](https://www.gnu.org/software/emacs/manual/html_node/emacs/Help.html)
  The primary source for the help system. Use for: each `C-h` command and what its buffer shows.
- [An Introduction to Programming in Emacs Lisp](https://www.gnu.org/software/emacs/manual/eintr.html)
  The official beginner text. Also inside Emacs as an Info manual. Use for: the Elisp lessons. Pages Run a Program, Making Errors, Void Variable and Using setq read on 2026-11-21 for lesson 2.
- [GNU Emacs Lisp Reference Manual](https://www.gnu.org/software/emacs/manual/html_node/elisp/index.html)
  The exact definition of each function. Use for: argument lists and edge cases, for example `add-hook` in Setting Hooks.
- [Org manual](https://orgmode.org/manual/)
  Use for: agenda and capture. Not yet re-read for this course.
- [Evil documentation](https://evil.readthedocs.io)
  Use for: how evil differs from Vim. Not yet re-read for this course.

## Wisdom (Communities)

- [Doom Discord](https://discord.doomemacs.org)
  The main live support channel. Use for: breakage that survives your own debugging. Bring a backtrace.
- [Doom GitHub Discussions](https://discuss.doomemacs.org)
  Replaced the Discourse. Use for: searchable questions and announcements.
- [Sacha Chua's Emacs News](https://sachachua.com/blog/category/emacs-news/)
  Weekly digest of the wider Emacs community. Use for: finding features and packages you did not know about.

## Gaps

- `docs.doomemacs.org` says that it is outdated. New docs and a wiki (`wiki.doomemacs.org`) are announced but not published. Doom v3 is in preparation, so paths and commands can move. Check the `core` repo docs before each lesson.
- No checked source yet for Doom's full default keybinding list. Read the bindings from the running editor (`SPC h b b`).
- No vetted resource yet for evil editing drills or for Doom module authoring.
