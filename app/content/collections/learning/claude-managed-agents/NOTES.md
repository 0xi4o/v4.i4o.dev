# Notes

Working notes for the teacher. Not part of the published course.

## How Ilango wants to be taught

- This course is a fresh start (2026-11-29). Do not assume knowledge or work from the harness engineering course, the Fantasy course or the earlier Managed Agents course. Do not refer to them in lessons.
- Assume zero: no Managed Agents, no Claude API, no agent harness terms without a definition first.
- Go for all lesson code.
- Depth: the whole platform, not only what the coss.work agent needs.
- Writing: ASD-STE100 style. Plain words, active voice, one idea in each sentence, British spelling, sentence-case headings, little bold. See `About Me/writing-rules.md` in `claude-cowork-os`.
- Be honest about what is not verified. Say "not run" when code was not run.
- Pace: assumed to be "a lesson when I ask". Not confirmed.
- Community: not asked yet.

## Decisions made on 2026-11-29

- Project: the coss.work job search agent (his choice).
- Lesson 1 uses `bash` + `curl` + `jq` against the Ashby job board API, not `web_fetch`. Reasons: most coss.work companies use Ashby, the Ashby JSON API gives clean data, and a `bash` call shows the sandbox at work. Not tested: whether `web_fetch` can read an Ashby board page or a JSON response.
- Lesson 1 uses SigNoz because it is already listed in coss.work. Its board had 12 or more roles and about 138,000 characters of JSON on 2026-11-29, so the prompt tells the agent to filter with `jq`.
- Model for lessons: `claude-sonnet-5-5`. Budget cap: 50 US cents for each session.
- The glossary is not written yet. The rule is to add a term only when he can use it. Start `reference/glossary.mdx` after he does the lesson 1 quiz.

## Checked and not checked

- Go names in lesson 1: each one checked against `anthropic-sdk-go` source at `v2.15.0` and the docs' Go samples. `gofmt` accepts the file.
- Not compiled and not run. No API key in the teaching session. The Go module proxy was not reachable, and a build with checksum checks off was refused, correctly.
- Not known: whether `StreamEvents` connects before `Send` returns in the Go SDK. The docs' Go sample uses this order, so the lesson does too. If the first events are missing on his run, read the stream's first events with `Events.List`.
- Not known: sandbox start time, the ID prefix of an environment, the exact set of events for a one-tool run. The output in lesson 1 is a sketch and says so.
- The MDX files compile with `@mdx-js/mdx` and the components type-check with `tsc --strict` (React 19 types). His site's own renderer is not tested.

## Review queue (spacing)

Open lesson 2 with recall on these, before new material:

- The four parts, one line each.
- Why the stream opens before the send.
- What `idle` means and how it differs from `terminated`.
- What you get if you leave out `networking`.

Add any quiz question he misses in lesson 1.

## Planned order (will change)

1. Your first session. Written.
2. Create once, run many times: agent IDs, versions, update rules, clean-up. Go set-up code or `ant apply`.
3. The event stream in full: list past events, reconnect, tool results, usage, errors, stop reasons.
4. Talk to a session: follow-up messages, interrupt, idle and resume.
5. Structured results: a custom tool that returns company data in the coss.work schema.
6. Limits: networking, tool set, permission policies, prompt injection from job pages.
7. Files and the sandbox: put the repo data in, get results out.
8. GitHub access and vaults: clone, branch, open a pull request.
9. Approval: tool confirmations on the write path.
10. Skills: the coss.work rules as a skill.
11. MCP connector.
12. Outcomes: a rubric for a valid company file.
13. Scheduled deployments, budgets on deployments, webhooks.
14. Observability: usage, cost, logs. Operate it.
15. Memory stores.
16. Multi-agent sessions and workflow runs.
17. Self-hosted sandboxes, and self-hosted Managed Agents.

## Open questions for Ilango

- Is the success list in `MISSION.md` right? It is a draft from three answers.
- Where does the agent code live, and what is the agent's name?
- Does the agent only add and update listings, or does it also remove them?
- Pace, and whether he wants a community.

## Workspace conventions

- Lessons, references and learning records are MDX with the standard frontmatter. Each lesson body is inside `<Lesson>` from `assets/Lesson.tsx`.
- Shared components: `Lesson` (also `Aside`, `PrimarySource`, `AskYourTeacher`), `FourParts`, `Steps`, `Quiz`, `Recall`, `Table`. Read `assets/` before you write a new one.
- No Markdown tables in MDX. Plain MDX has no table syntax without `remark-gfm`, and the site's plugins are not known. Use `<Table>`.
- Inside a JSX block in MDX, keep Markdown flush left with blank lines round it. Indented fences do not parse reliably.
- `index.md` belongs to the site (title, tags, progress). Left as it was.
