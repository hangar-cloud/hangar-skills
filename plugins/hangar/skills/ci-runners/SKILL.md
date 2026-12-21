---
name: ci-runners
description: "Run GitHub Actions jobs on Hangar's CI runners, find why a job failed and where the time goes. Use for runs-on hangar-* labels, CI profiles, failed jobs and the CI cache."
---

# Run GitHub Actions jobs on Hangar and fix the ones that fail

This task has a guide on Hangar's MCP server, kept with the API it describes. Read it before the first call, and follow its steps in order:

- Call the `guide` tool of the `hangar` MCP server with `{ "name": "ci-runners" }`, or read the resource `hangar://guides/ci-runners`.
- If it answers that there is no such guide, call `guide` without a name for the list, and read the one that fits.

Every change takes `dryRun`: try it first when the person has not asked for the change itself. An error carries a `code` and a `fix` that says what to do next.

If the `hangar` server is not connected, or answers that it needs authentication, ask the person to sign in to it: in Claude Code, `/mcp` and the `hangar` server; in Codex, `codex mcp login hangar`; Cursor and Antigravity ask when the plugin is added. Their browser opens Hangar, where they choose the workspace you act in.
