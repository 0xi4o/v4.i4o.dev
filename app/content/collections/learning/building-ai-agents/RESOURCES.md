# Building AI agents with Fantasy: resources

## Knowledge

- Source: Fantasy checkout at `~/Probes/fantasy` (v0.48.2; upstream [charmbracelet/fantasy](https://github.com/charmbracelet/fantasy))
  The library itself. Use for: every claim about behaviour. Start with `model.go` (model contract), `content.go` (messages and parts), `tool.go` (tools), `agent.go` (the loop), `providers/openai/` (the OpenAI adapter). Tests (`agent_test.go`, `agent_stream_test.go`) show intended behaviour.
- Source: `~/Probes/fantasy/examples/`
  Six runnable programs: `simple` (agent with one tool), `stream` (callbacks), `structured-outputs`, `web-search` (provider tools), `moon`, `computer-use`. Use for: a working shape to copy before a lesson changes it.
- Generated wiki: `~/Probes/fantasy/openwiki/` (start at `quickstart.md`)
  Short pages with source lists: `architecture/model-contract.md`, `workflows/agent-steps.md`, `workflows/structured-output.md`, `integrations/provider-adapters.md`, `operations/retries-and-errors.md`, `testing/regression-tests.md`. Use for: orientation before reading source. It is generated, so check it against the source.
- Code index: `~/Probes/fantasy/.codegraph/codegraph.db` (SQLite: `nodes`, `edges`, `nodes_fts`)
  Use for: "who calls this" and "what implements this" questions across the repo.
- [GoDoc: `charm.land/fantasy`](https://pkg.go.dev/charm.land/fantasy)
  The exported API with doc comments. Use for: signatures and option lists.
- [Fantasy README](https://github.com/charmbracelet/fantasy#readme)
  The official overview and the list of what Fantasy does not support yet (image models, audio models, PDF uploads). Use for: scope checks.
- [Crush](https://github.com/charmbracelet/crush), the coding agent that Fantasy was built for
  A production agent on Fantasy. Use for: how a real program arranges tools, prompts and permissions. Read it after the tools lessons.
- [Article: "Building effective agents" by Erik Schluntz and Barry Zhang (Anthropic)](https://www.anthropic.com/engineering/building-effective-agents)
  The clearest vendor-neutral account of workflows, agents and when each one fits. Use for: design decisions (does coss.work need an agent or a fixed pipeline for this step?).
- [Article: "Writing tools for agents" (Anthropic)](https://www.anthropic.com/engineering/writing-tools-for-agents)
  Use for: tool names, descriptions and return values. Not read in full yet; read it before the tools lessons.
- [OpenAI API reference: list models](https://developers.openai.com/api/reference/resources/models/methods/list)
  Use for: the model IDs that your key can call.
- [OpenAI help: "What are tokens and how to count them?"](https://help.openai.com/en/articles/4936856-what-are-tokens-and-how-to-count-them)
  Use for: token rules of thumb and the token categories that show in usage.
- [OpenAI help: "Best practices for API key safety"](https://help.openai.com/en/articles/5112595-best-practices-for-api-key-safety)
  Use for: where to keep the key.
- [Go documentation: toolchains](https://go.dev/doc/toolchain)
  Use for: why `go get` changes the Go version (Fantasy v0.48.2 needs Go 1.27.4).

## Wisdom (communities)

- [Charm Discord](https://charm.land/discord) and [Charm Slack](https://charm.land/slack)
  The maintainers of Fantasy and Crush answer there. Use for: "is this the intended way" questions and design feedback on the agent.
- [Fantasy issues](https://github.com/charmbracelet/fantasy/issues)
  Use for: bugs and missing provider behaviour. Search before a lesson relies on an edge case.

## Gaps

- No official Fantasy guide exists beyond the README, the examples and GoDoc. The source is the textbook.
- The `aureliushq/coss.work` repo is not read yet (data files, entry format, contribution rules). The tools lessons need it.
- No trusted source chosen yet for agent testing and evaluation.
- The current OpenAI model line-up and prices are not checked. Lessons read the model ID from an environment variable until they are.
- The OpenAI function-calling guide and the GitHub REST API pages for branches and pull requests are not added yet. Add them with the lessons that use them.
