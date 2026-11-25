# Mission: Building AI agents with Fantasy

## Why

coss.work is my job board for engineering roles at commercial open-source (COSS) companies. I want an agent, written in Go with Fantasy, that finds COSS companies that are hiring and opens pull requests to the `aureliushq/coss.work` repo. I ship the agent. I do not build the harness under it.

## Success looks like

- One command runs the agent. It finds COSS companies with open engineering roles and opens a pull request to `aureliushq/coss.work` with the new or changed entries.
- Each pull request names its sources (the careers page or job post URL for each entry), so I can review it in minutes.
- I can write a typed tool from memory, and I can explain how the agent decides to call it and when the loop stops.
- The agent has limits that I set: a maximum number of steps, a token budget, and a dry-run mode before any write action.
- I can test the agent without live model calls, and I know the token cost of one run.
- Later: the agent runs on a schedule without me.

## Constraints

- Go, Fantasy (`charm.land/fantasy`), OpenAI as the provider.
- Standalone course. It starts from zero and assumes nothing from the stopped harness-engineering course.
- The Fantasy checkout at `~/Probes/fantasy` (v0.48.2, with CodeGraph and OpenWiki) is the reference. Source and tests win over generated wiki pages.
- Short lessons, one tangible result each. Pace: a lesson when I ask (assumed, not yet confirmed).

## Out of scope

- A harness or provider layer of my own.
- Fantasy internals beyond what a lesson needs to explain behaviour.
- Other providers, local models, multi-agent systems and terminal UI front ends, for now.
- The coss.work site itself (front end, hosting, design).
