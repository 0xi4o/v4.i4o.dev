# Notes

Working notes for the teacher. Read this file before each lesson.

## How Ilango wants to be taught

- Start from zero. Assume no knowledge from the stopped harness-engineering course.
- ASD-STE100 Simplified Technical English: plain approved words, active voice, one idea per sentence. British spelling. Sentence-case headings. No padding.
- Explain concepts. He prefers a conceptual explanation to a direct fix when something breaks.
- Technical detail is welcome, but translate jargon. Every new term goes in `reference/glossary.mdx` and keeps that meaning.
- He knows Go (generics, concurrency) and has about ten years as an engineer. Do not teach Go basics.
- He knows `jq`, `rg`, `fd` and `curl` from the CLI tools course.
- He watches API spending (stated in the harness course). Use a small model, say what a lesson costs in tokens, and prefer recorded responses to live calls where a lesson allows it.

## Set-up

- Provider: OpenAI. Key in `OPENAI_API_KEY`. Model ID in `COSSBOT_MODEL` (no model ID is hard-coded, because the current OpenAI line-up was not checked).
- Working name of the agent and its Go module: `cossbot`. He has not chosen a name. Ask.
- Fantasy reference: `~/Probes/fantasy`, version 0.48.2 (`version.txt`), commit `8071b14`. Local tags stop at v0.45.2, so lessons link to `main` on GitHub.
- CodeGraph query (no CLI needed): `sqlite3 ~/Probes/fantasy/.codegraph/codegraph.db`, tables `nodes` (kind, name, qualified_name, file_path, start_line, signature) and `edges` (source, target, kind: calls, implements, references, instantiates).
- OpenWiki pages are generated. Check them against source before a lesson states a behaviour.

## Facts found in the source (checked 25 Nov 2026)

- `openai.New` and `provider.LanguageModel` send no request. The first network call is `model.Generate`. A wrong key or model ID shows there.
- The OpenAI provider uses Chat Completions by default. `openai.WithUseResponsesAPI()` selects the Responses API; the web-search provider tool needs it.
- The OpenAI SDK client is built with zero retries. Retries come from the agent (`DefaultRetryOptions`), not from a direct `model.Generate`.
- `ResponseContent.Text()` returns the first text part only.
- `Usage.InputTokens` excludes cached tokens for OpenAI (the adapter subtracts them).
- A tool that returns a Go `error` loses its response. A tool with a message for the model returns `NewTextErrorResponse` and a nil error.
- `Generate` runs tools one at a time. `Stream` can run tools marked parallel, five at most.
- `AgentResult.Response` is the most recent step that has text. Read `Steps` for the full record.

## Limits of what was checked

- Lesson code was read against the Fantasy source line by line. It was not compiled or run: the teaching session has no Go 1.27 toolchain and no OpenAI key. Treat the first run of each lesson's code as the real test, and fix the lesson when it differs.
- The shared components were type-checked and rendered once outside the site. They were written fresh because the other course folders were not connected. If they clash with the site's renderer or with the Doom Emacs course components, align them.
- Links between lessons and references use relative `.mdx` paths. Change them if the site routes differently.

## Planned order (a guide, not a schedule)

1. Hello, model: provider, model, one call, the response. (written)
2. Messages: roles, the system prompt, and why the model remembers nothing between calls.
3. First tool: a typed Go function, the schema from struct tags, the first agent run.
4. The loop: steps, finish reasons, stop conditions, tool errors the model can read.
5. Read tools for coss.work: fetch a careers page, read the repo's data files.
6. Structured output: a typed company and job record with `object.Generate`.
7. Streaming and callbacks: watch a run while it happens.
8. Web search as a provider tool (Responses API).
9. Write tools with guards: branch, commit, open a pull request; dry run first.
10. Limits and failure: retries, token budgets, `PrepareStep`.
11. Tests without live calls: recorded responses, then simple evaluations.
12. Run on a schedule (GitHub Actions).

Interleave short recall of earlier lessons into each new one.

## Open questions for Ilango

- Pace: a lesson when asked, like the other slow-burn courses? (assumed)
- Name of the agent and module.
- How coss.work stores its data, and what a good pull request looks like to him. Read the repo before lesson 5.
- Should the agent only propose pull requests, or also update existing entries and remove closed roles?
