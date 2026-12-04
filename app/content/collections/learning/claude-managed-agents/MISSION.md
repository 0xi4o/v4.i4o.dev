# Mission: Claude Managed Agents

## Why

I want to ship a job search agent for [coss.work](https://coss.work) on Claude Managed Agents. The agent finds commercial open-source companies that are hiring, and it opens pull requests that add or correct their listings. I also want to know the whole platform, so that I can choose it or reject it for later products with reasons.

## Success looks like

- A scheduled agent checks the job boards of the companies in `aureliushq/coss.work`. When a listing is out of date, it opens a pull request, and the pull request passes the repo's `Validate companies` check.
- The agent finds a COSS company that is not listed and opens a pull request with a valid company file.
- Each run has the smallest network and tool access that the job needs, and a spend cap. I can explain each limit.
- I can read a session's event log and say what the agent did, what it cost and why it stopped.
- I can explain each part of the platform and say when I would use it: agents and versions, environments, sessions and events, tools and permission policies, skills, MCP, vaults, outcomes, memory, multi-agent sessions, scheduled deployments and self-hosted sandboxes.
- All agent code is in Go.

## Constraints

- I start from zero. Lessons assume no knowledge of Managed Agents, the Claude API or agent harnesses, and no work from earlier courses.
- Lesson code is Go with `github.com/anthropics/anthropic-sdk-go/v2`.
- The service is in beta. Lessons follow the current docs and name the SDK version they were checked against.
- Runs cost real money. Each lesson run has a session budget.
- Pace: a lesson when I ask. (Assumed, not confirmed.)

## Out of scope

- My own agent loop or harness.
- Other agent frameworks and other model providers.
- Claude Code, the Agent SDK and the Claude apps.
- The coss.work site itself: its UI, its validator and its hosting.
