---
name: start
description: "Start working with Hangar from this repository: what the connected token can do, how Hangar is laid out, and which service this repository deploys to. Use first in a session that touches Hangar, or when unsure where to begin."
---

# Start here

This task has a guide on Hangar's MCP server, kept with the API it describes. Read it before the first call, and follow its steps in order:

- Call the `guide` tool of the `hangar` MCP server with `{ "name": "start" }`, or read the resource `hangar://guides/start`.
- If it answers that there is no such guide, call `guide` without a name for the list, and read the one that fits.

Every change takes `dryRun`: try it first when the person has not asked for the change itself. An error carries a `code` and a `fix` that says what to do next.

If the `hangar` server is not connected, or answers that it needs authentication, ask the person to sign in to it: in Claude Code, `/mcp` and the `hangar` server; in Codex, `codex mcp login hangar`; Cursor and Antigravity ask when the plugin is added. Their browser opens Hangar, where they choose the workspace you act in.
