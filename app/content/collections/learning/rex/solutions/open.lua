-- ~/.config/rex/open.lua
-- Lesson 5. Run it with: rex do ~/.config/rex/open.lua project=v4
-- From lesson 6, the open_project action does this work.

-- Tell require where the other files are.
package.path = os.getenv("HOME") .. "/.config/rex/?.lua;" .. package.path

local projects = require("projects")
local launcher = require("launcher")

local project = projects[rex.args.project]
if project == nil then
  error("usage: rex do open.lua project=<name>", 0)
end

return launcher.open(project)
