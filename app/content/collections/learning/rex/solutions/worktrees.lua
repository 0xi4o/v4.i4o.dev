-- ~/.config/rex/worktrees.lua
-- Asks git for the worktrees of a repository.

local M = {}

-- Runs git in `root` and returns what it printed. Raises an error if git fails.
local function git(root, args)
  local argv = { "git" }
  for _, arg in ipairs(args) do
    argv[#argv + 1] = arg
  end
  local result, err = rex.exec(argv, { cwd = root, timeout = 20 })
  if result == nil then
    error(err, 0)
  end
  if not result.ok then
    error("git " .. table.concat(args, " ") .. ": " .. result.stderr, 0)
  end
  return result.stdout
end

-- Parses the text of `git worktree list --porcelain`.
-- Each worktree is a group of lines. An empty line ends a group.
function M.parse(text)
  local list = {}
  local current = nil
  for line in (text .. "\n"):gmatch("(.-)\n") do
    if line == "" then
      if current ~= nil then
        list[#list + 1] = current
        current = nil
      end
    else
      current = current or {}
      local name, value = line:match("^(%S+) ?(.*)$")
      if name == "worktree" then
        current.path = value
      elseif name == "branch" then
        current.branch = (value:gsub("^refs/heads/", ""))
      elseif name == "bare" then
        current.bare = true
      elseif name == "detached" then
        current.detached = true
      end
    end
  end
  if current ~= nil then
    list[#list + 1] = current
  end
  return list
end

-- Returns the worktrees you can work in: { path, dir, branch }.
-- The bare repository is in git's list, but it has no files to edit, so it is left out.
function M.list(root)
  local usable = {}
  local text = git(root, { "worktree", "list", "--porcelain" })
  for _, worktree in ipairs(M.parse(text)) do
    if not worktree.bare then
      worktree.dir = worktree.path:match("([^/]+)/?$")
      usable[#usable + 1] = worktree
    end
  end
  return usable
end

-- Makes a worktree in `root/name`. Git makes a branch with the same name
-- if there is none. Returns the path of the worktree.
function M.add(root, name)
  git(root, { "worktree", "add", name })
  return root .. "/" .. name
end

return M
