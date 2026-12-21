---
name: runtime-issues
description: "Investigate a running Hangar service that errors, crashes, is slow or runs out of memory, from its events, logs, requests and metrics. Use for production incidents and 5xx errors."
---

# Find out why a running service misbehaves

This task has a guide on Hangar's MCP server, kept with the API it describes. Read it before the first call, and follow its steps in order:

- Call the `guide` tool of the `hangar` MCP server with `{ "name": "runtime-issues" }`, or read the resource `hangar://guides/runtime-issues`.
- If it answers that there is no such guide, call `guide` without a name for the list, and read the one that fits.

Every change takes `dryRun`: try it first when the person has not asked for the change itself. An error carries a `code` and a `fix` that says what to do next.

If the `hangar` server is not connected, or answers that it needs authentication, ask the person to sign in to it: in Claude Code, `/mcp` and the `hangar` server; in Codex, `codex mcp login hangar`; Cursor and Antigravity ask when the plugin is added. Their browser opens Hangar, where they choose the workspace you act in.
