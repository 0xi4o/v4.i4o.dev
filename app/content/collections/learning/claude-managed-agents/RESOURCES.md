# Claude Managed Agents resources

Read on 2026-11-29. The service is in beta, so the docs win over any lesson when they disagree.

## Knowledge

### Start here

- [Docs: Claude Managed Agents overview — Anthropic](https://platform.claude.com/docs/en/managed-agents/overview)
  What the service is, the four parts, when to use it, beta access and data retention. Use for: the map, and for "is this the right tool?".
- [Docs: Get started with Claude Managed Agents — Anthropic](https://platform.claude.com/docs/en/managed-agents/quickstart)
  Agent, environment, session and event stream in one page, with Go samples. Use for: the shape of every lesson's code. Primary source for lesson 1.
- [Docs: Reference — Anthropic](https://platform.claude.com/docs/en/managed-agents/reference)
  All event types, rate limits, MCP server types. Use for: "what is this event?".

### The four parts

- [Docs: Define your agent — Anthropic](https://platform.claude.com/docs/en/managed-agents/agent-setup)
  Agent fields, versions, update rules, archive. Use for: lesson 2 (create once, versions).
- [Docs: Tools — Anthropic](https://platform.claude.com/docs/en/managed-agents/tools)
  The eight built-in tools, how to turn them on and off, custom tools. Use for: least tool access, and structured results through a custom tool.
- [Docs: Cloud environment setup — Anthropic](https://platform.claude.com/docs/en/managed-agents/environments)
  Networking modes, allowed hosts, packages, the risks of unrestricted networking. Use for: every network decision.
- [Docs: Cloud sandbox reference — Anthropic](https://platform.claude.com/docs/en/managed-agents/cloud-sandboxes-reference)
  What is installed in the sandbox (curl, jq, git, Go, Node, Python) and its size limits. Use for: "can the agent run X?".
- [Docs: Start a session — Anthropic](https://platform.claude.com/docs/en/managed-agents/sessions)
  Create, pin an agent version, initial events, overrides, budgets, vault IDs. Use for: every session call.
- [Docs: Session operations — Anthropic](https://platform.claude.com/docs/en/managed-agents/session-operations)
  Statuses, update, list, archive, delete. Use for: clean-up and operations.
- [Docs: Session event stream — Anthropic](https://platform.claude.com/docs/en/managed-agents/events-and-streaming)
  Stream, send, reconnect, list past events, interrupt, tool confirmations, custom tool results. Use for: the event lessons.
- [Docs: Session budgets — Anthropic](https://platform.claude.com/docs/en/managed-agents/budgets)
  The spend cap, what counts as list cost, what happens at the cap. Use for: cost in every lesson.

### Later lessons (linked from the pages above, not yet read)

- [Permission policies](https://platform.claude.com/docs/en/managed-agents/permission-policies) — when a tool call needs approval.
- [Restrict web search and web fetch domains](https://platform.claude.com/docs/en/managed-agents/tools-web-restrictions)
- [Secure deployment](https://platform.claude.com/docs/en/managed-agents/secure-deployment) — least privilege for agents.
- [Skills](https://platform.claude.com/docs/en/managed-agents/skills), [MCP connector](https://platform.claude.com/docs/en/managed-agents/mcp-connector), [Vaults](https://platform.claude.com/docs/en/managed-agents/vaults), [Files](https://platform.claude.com/docs/en/managed-agents/files)
- [Define outcomes](https://platform.claude.com/docs/en/managed-agents/define-outcomes), [Session observability](https://platform.claude.com/docs/en/managed-agents/session-observability), [Webhooks](https://platform.claude.com/docs/en/managed-agents/webhooks), [Event deltas](https://platform.claude.com/docs/en/managed-agents/event-deltas)
- [Scheduled deployments](https://platform.claude.com/docs/en/managed-agents/scheduled-deployments), [Multiagent orchestration](https://platform.claude.com/docs/en/managed-agents/multiagent-orchestration), [Workflow runs](https://platform.claude.com/docs/en/managed-agents/workflow-runs)
- [Choosing an agent environment](https://platform.claude.com/docs/en/managed-agents/choosing-an-environment), [Self-hosted sandboxes](https://platform.claude.com/docs/en/managed-agents/self-hosted-sandboxes), [Self-hosted Managed Agents](https://platform.claude.com/docs/en/managed-agents/self-hosted)

### Code

- [Source: anthropic-sdk-go — Anthropic](https://github.com/anthropics/anthropic-sdk-go)
  The Go SDK. Lesson code is checked against tag `v2.15.0`. The Managed Agents types are in `betaagent.go`, `betaenvironment.go`, `betasession.go` and `betasessionevent.go`. Use for: the exact Go name of any field. The source wins over a doc sample.
- [Source: anthropic-cli (`ant`) — Anthropic](https://github.com/anthropics/anthropic-cli/releases)
  The CLI. `ant apply` makes agents and environments from files and records their IDs in `claude-lock.json`. Use for: lesson 2, and for a quick look at a session from the terminal.
- [Source: claude-quickstarts, managed-agents — Anthropic](https://github.com/anthropics/claude-quickstarts/tree/main/managed-agents)
  Complete example apps. Use for: how a real app maps sessions and events to a UI.

### The project

- [Source: aureliushq/coss.work](https://github.com/aureliushq/coss.work)
  The repo that the agent works on. One JSON file for each company at `app/data/companies/<first letter>/<slug>.json`, rules in `app/data/company.schema.json`, fixed id lists in `tech.json`, `positions.json` and `locations.json`, and a `Validate companies` check on each pull request. Use for: what a correct result looks like.
- Ashby job board API: `https://api.ashbyhq.com/posting-api/job-board/<board name>`
  Returns JSON: a `jobs` list with `title`, `department`, `team`, `location`, `employmentType`, `isRemote`, `jobUrl` and long descriptions. Most companies on coss.work use Ashby. Checked by one fetch of the SigNoz board on 2026-11-29. Ashby's own docs for this API are not read yet.

### Background

- [Blog: Claude Managed Agents announcement — Anthropic](https://claude.com/blog/claude-managed-agents)
  Why the service exists, in Anthropic's words. Use for: the pitch, not for API details.

## Wisdom (communities)

- [Claude Community — Anthropic](https://www.claude.com/community)
  The page that links to the Claude Developer Discord and to local meetups. Use for: questions that the docs do not answer, and to see how other people run agents in production. Not joined yet. Ilango has not said whether he wants a community.
- [Issues: anthropic-sdk-go](https://github.com/anthropics/anthropic-sdk-go/issues)
  Use for: a Go SDK bug or a doc sample that does not compile.

## Gaps

- No source yet for the model token prices that apply to a session. The budgets page gives the runtime and web search prices only.
- GitHub access for a session (clone, branch, pull request) is in the docs navigation, but the page is not read yet. The write path of the project depends on it.
- Memory stores: the SDK has the types, but no docs page is read yet.
- No independent write-up from a team that runs Managed Agents in production. The secondary articles found so far are vendor marketing and are left out.
- Whether the API refuses a second environment or agent with the same name. Lesson 1 avoids the question with a time suffix.
