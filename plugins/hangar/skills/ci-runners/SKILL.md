---
name: ci-runners
description: "Run GitHub Actions jobs on Hangar's CI runners, find why a job failed and where the time goes. Use for runs-on hangar-* labels, CI profiles, failed jobs and the CI cache."
---

# Run GitHub Actions jobs on Hangar and fix the ones that fail

- A workflow job runs on Hangar when its `runs-on` asks for a `hangar-*` label. `listCiLabels` lists what it may ask for; `listCiInstallations` says whether CI is on for each GitHub installation, and why not.
- A profile sets a label's size, image, cache and timeout: `createCiProfile` with a `name` makes the label `hangar-<name>`; `updateCiProfile` changes it.

Why a job failed:

1. `listCiJobs` with `conclusion: "failure"`, and `repository` or `branch`, finds it.
2. `getCiJob` gives its `steps`: the first with `conclusion` `failure` is the one to read.
3. `getCiJobLog` with that `step` and `lines` (say 200) gives the end of its log; each step says how many lines were left out (`omitted`). Without them the whole log comes back, which can be megabytes.

Where the time goes: `getCiInsights` groups the last 30 days' jobs by `groupBy` (`repository`, `workflow`, `job`, `profile` or `cache`): queue, duration, cache and how much of its size each used. `listCiCaches` and `getCiCache` show the caches; `deleteCiCache` empties one.

The tools named here are those of the `hangar` MCP server. Every change takes `dryRun`: try it first when the person has not asked for the change itself. An error carries a `code` and a `fix` that says what to do next.

If the `hangar` server is not connected, or answers that it needs authentication, ask the person to sign in to it: in Claude Code, `/mcp` and the `hangar` server; in Codex, `codex mcp login hangar`; Cursor and Antigravity ask when the plugin is added. Their browser opens Hangar, where they choose the workspace you act in.
