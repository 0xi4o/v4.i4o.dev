-- ~/.config/rex/launcher.lua
-- Builds a Rex session from one entry in projects.lua.

local M = {}

local SHELL = "com.superlogical.terminal.shell"

-- A Rex call that fails returns nil and a message. It does not raise an error.
-- check() raises the message, so one failed step stops the launcher.
local function check(result, err)
  if result == nil then
    error(err or "unknown error", 0)
  end
  return result
end

-- One pane: a shell in `root`. Rex types `input` into it, like smug's `commands`.
local function term(root, input)
  local options = { cwd = root }
  if input ~= nil and input ~= "" then
    options.initial_input = input .. "\n"
  end
  return rex.layout.block{ flavor = SHELL, options = options }
end

-- Panes side by side with equal widths, like smug's even-horizontal.
-- row({ a, b, c }) gives a one third, then splits the rest between b and c.
local function row(blocks, from)
  from = from or 1
  local count = #blocks - from + 1
  if count == 1 then
    return blocks[from]
  end
  return rex.layout.horizontal(1 / count, blocks[from], row(blocks, from + 1))
end

-- Returns the ID of the session with this label, or nil.
local function find_session(label)
  local result = check(rex.call("session.list"))
  -- CHECK: the list is in result.sessions, or result is the list.
  for _, session in ipairs(result.sessions or result) do
    if session.label == label then
      return session.session_id
    end
  end
  return nil
end

-- Runs quick shell lines and stops at the first failure.
-- A login shell (-l) reads your PATH, so `docker` and `just` are found.
function M.run_lines(lines, cwd)
  for _, line in ipairs(lines or {}) do
    local result = check(rex.exec({ "/bin/zsh", "-lc", line }, { cwd = cwd, timeout = 20 }))
    if not result.ok then
      error(line .. ": " .. result.stderr, 0)
    end
  end
end

-- Opens `project`. `opts.root` and `opts.label` replace the project's values.
function M.open(project, opts)
  opts = opts or {}
  local root = opts.root or project.root
  local label = opts.label or project.label

  local existing = find_session(label)
  if existing ~= nil then
    return { session_id = existing, label = label, created = false }
  end

  M.run_lines(project.before_start, root)

  local created = check(rex.call("session.create", { label = label }))
  -- CHECK: the field that holds the new session's ID.
  local session_id = created.session_id

  local first
  for _, window in ipairs(project.windows) do
    local blocks = {}
    for i, input in ipairs(window.panes) do
      blocks[i] = term(root, input)
    end
    local made = check(rex.session.new_window{
      session_id = session_id,
      window_label = window.name,
      layout = row(blocks),
      focus = false,
    })
    first = first or made.window_id
  end

  check(rex.session.focus_window{ session_id = session_id, window_id = first })
  return { session_id = session_id, label = label, created = true }
end

return M
