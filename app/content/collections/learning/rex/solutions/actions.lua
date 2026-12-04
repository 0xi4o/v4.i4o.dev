-- ~/.config/rex/actions.lua
-- Custom actions. init.lua loads this file with require("actions").

local projects = require("projects")
local launcher = require("launcher")
local worktrees = require("worktrees")

-- A prompt that the person cancelled returns nil and "cancelled". That is not an error.
-- Other reasons (timeout, no_client, failed) are errors.
local function answered(value, why)
  if value == nil and why ~= "cancelled" then
    error("prompt failed: " .. tostring(why), 0)
  end
  return value
end

local function pick_project()
  local items = {}
  for name, project in pairs(projects) do
    items[#items + 1] = {
      id = name,
      title = name,
      subtitle = project.root,
      icon = "folder",
    }
  end
  table.sort(items, function(a, b) return a.id < b.id end)
  return answered(rex.ui.pick{ title = "Open project", items = items })
end

-- Returns a path (a worktree that exists) or { text = name } (a name that was typed).
local function pick_worktree(project)
  local items = {}
  for _, worktree in ipairs(worktrees.list(project.root)) do
    items[#items + 1] = {
      id = worktree.path,
      title = worktree.dir,
      subtitle = worktree.branch or "detached",
      icon = "branch",
    }
  end
  return answered(rex.ui.pick{
    title = "Worktree",
    placeholder = "Pick a worktree, or type a new name",
    items = items,
    allow_other = true,
  })
end

rex.action{
  name = "open_project",
  title = "Open project",
  description = "Open the Rex session for a project, or make it.",
  category = "Projects",
  keywords = { "smug", "session" },
  args = { project = "string?", worktree = "string?" },
  run = function(ctx, args)
    local name = args.project or pick_project()
    if name == nil then
      return
    end
    local project = projects[name]
    if project == nil then
      error("no project named " .. name, 0)
    end

    if not project.worktrees then
      return launcher.open(project)
    end

    local path
    local dir = args.worktree
    if dir ~= nil then
      path = project.root .. "/" .. dir
    else
      local choice = pick_worktree(project)
      if choice == nil then
        return
      end
      if type(choice) == "table" then
        -- A new name was typed. Make the worktree, then set it up.
        dir = choice.text:match("^%s*(.-)%s*$")
        if dir == "" then
          return
        end
        path = worktrees.add(project.root, dir)
        launcher.run_lines(project.setup, path)
      else
        path = choice
        dir = path:match("([^/]+)/?$")
      end
    end

    return launcher.open(project, {
      root = path,
      label = string.format(project.label, dir),
    })
  end,
}
