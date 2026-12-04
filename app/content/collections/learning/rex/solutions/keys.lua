-- ~/.config/rex/keys.lua
-- The prefix key from ~/.config/tmux/tmux.conf, as Rex key sequences.

local prefix = "ctrl+a"

-- key("c", ...) binds Ctrl+A, then C.
local function key(k, action, args)
  rex.bind(prefix .. ">" .. k, action, args)
end

-- tmux: bind-key C-a send-prefix. Ctrl+A twice sends one Ctrl+A to the program.
key("ctrl+a", "pane.send_key", { key = "ctrl+a" })

-- tmux: bind r source-file ~/.config/tmux/tmux.conf
key("r", "client.config.reload")

-- Windows. Rex shows a window as a tab.
key("c", "client.tab.new")
key("n", "client.tab.next")
key("p", "client.tab.previous")
key(",", "client.tab.rename")
for i = 1, 9 do
  key(tostring(i), "client.tab.goto", { index = i })
end

-- Panes. Write a key without Shift applied: % is shift+5 and " is shift+'.
key("shift+5", "pane.split", { direction = "right" })
key("shift+'", "pane.split", { direction = "down" })
key("z", "pane.zoom")
key("x", "pane.close")
key("left", "pane.focus.left")
key("right", "pane.focus.right")
key("up", "pane.focus.up")
key("down", "pane.focus.down")

-- Sessions.
key("s", "session.switch")
key("shift+4", "session.rename") -- tmux: prefix then $

-- Copy mode. In it, v selects and y copies by default, as in your tmux.conf.
key("[", "pane.copy_mode.enter")

-- Lesson 6: the project picker.
key("o", "open_project")
