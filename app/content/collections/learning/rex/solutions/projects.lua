-- ~/.config/rex/projects.lua
-- One entry for each project. This file replaces the YAML files in ~/.config/smug.
--
-- An entry has:
--   label         the session label. For a worktree project, %s is the worktree directory.
--   root          the project directory. For a worktree project, the directory that holds the worktrees.
--   worktrees     true if the project is a bare clone with worktrees.
--   before_start  quick shell lines to run before the session is made (smug: before_start).
--   setup         quick shell lines to run one time in a new worktree.
--   windows       a list of { name = ..., panes = { ... } }.
-- A pane is the text that Rex types into a shell in that pane. "\n" starts a new line.

local home = os.getenv("HOME")

-- cosswork.yml, kobun-io.yml and v4.yml have the same two windows.
-- A function gives that shape a name.
local function vp_site(label, root)
  return {
    label = label,
    root = root,
    windows = {
      { name = "code", panes = { "gitty", "vp i\nvp run dev" } },
      { name = "agents", panes = { "claude" } },
    },
  }
end

return {
  v4 = vp_site("i4o-v4", home .. "/Work/v4.i4o.dev"),
  cosswork = vp_site("cosswork", home .. "/Work/coss.work"),
  ["kobun-io"] = vp_site("kobun-io", home .. "/Work/kobun.io"),

  docudex = {
    label = "docudex",
    root = home .. "/Work/docudex",
    windows = {
      { name = "code", panes = { "gitty", "claude" } },
      { name = "agents", panes = { "claude" } },
    },
  },

  ink = {
    label = "ink",
    root = home .. "/Work/ink",
    windows = {
      { name = "code", panes = { "gitty", "go build -o ink ." } },
      { name = "agents", panes = { "claude" } },
    },
  },

  scribe = {
    label = "scribe",
    root = home .. "/Work/scribe",
    windows = {
      { name = "code", panes = { "gitty", "vp i\nvp run dev" } },
      { name = "claude", panes = { "claude" } },
      { name = "codex", panes = { "codex" } },
    },
  },

  -- Worktree projects (lesson 7). smug used ${dir} for these.
  kobun = {
    label = "%s-kobun",
    root = home .. "/Work/kobun",
    worktrees = true,
    windows = {
      { name = "code", panes = { "gitty https://github.com/aureliushq/kobun", "vp i\nvp run dev" } },
      { name = "agents", panes = { "claude" } },
    },
  },

  watchtower = {
    label = "%s-watchtower",
    root = home .. "/Work/watchtower",
    worktrees = true,
    before_start = { "docker start postgres redis" },
    windows = {
      { name = "code", panes = { "gitty", "just server-dev", "just frontend-dev" } },
      { name = "agents", panes = { "claude", "amp" } },
    },
  },

  bunko = {
    label = "bunko-%s",
    root = home .. "/Dev/bunko",
    worktrees = true,
    before_start = { "docker start postgres redis" },
    windows = {
      { name = "amp", panes = { "opencode" } },
      { name = "droid", panes = { "amp" } },
      { name = "code", panes = { "zed .\ngitty" } },
      { name = "frontend", panes = { "just frontend-dev" } },
      { name = "server", panes = { "just server-dev" } },
    },
  },
}
