---
name: runtime-issues
description: "Investigate a running Hangar service that errors, crashes, is slow or runs out of memory, from its events, logs, requests and metrics. Use for production incidents and 5xx errors."
---

# Find out why a running service misbehaves

1. `listServiceEvents` is its timeline: changes, releases, restarts and out-of-memory kills of its replicas.
2. `countServiceLogs` with `level: "error"` says when the errors started; `listServiceLogs` with `level`, `q` (a search) and `from`/`to` reads them, newest first.
3. For a web service, `listServiceRequests` with `statusMin: 500`, or `minDurationMs`, finds the failing or slow requests.
4. `getServiceMetrics` gives CPU, memory, disk and network a point a minute, by replica.
5. `execInService` runs one command in a replica (`argv`, such as `["sh", "-c", "ls /app"]`) and answers its output.

What to do: `restartService` rolls the replicas over to new ones of the same release; `scaleService` changes `replicas` or `instanceType` within the plan; a bad release is rolled back as in the `failed-deploy` skill. For a cron service, `listCronRuns` and `getCronRunLogs` read its runs, and `runCronNow` runs it out of schedule.

The tools named here are those of the `hangar` MCP server. Every change takes `dryRun`: try it first when the person has not asked for the change itself. An error carries a `code` and a `fix` that says what to do next.

If the `hangar` server is not connected, or answers that it needs authentication, ask the person to sign in to it: in Claude Code, `/mcp` and the `hangar` server; in Codex, `codex mcp login hangar`; Cursor and Antigravity ask when the plugin is added. Their browser opens Hangar, where they choose the workspace you act in.
