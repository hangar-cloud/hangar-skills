# Hangar

Connects your coding agent to [Hangar](https://tryhangar.io), a cloud platform for apps. The plugin sets up Hangar's hosted MCP server (`https://mcp.tryhangar.io`) and adds one skill per task: deploying a repository for the first time, fixing a failed deploy, finding why a running service misbehaves, variables and secrets, custom domains, databases and volumes, and CI runners. Each skill carries the steps for its task and names the MCP tools they call.

## Install

In Claude Code:

```text
/plugin install hangar --marketplace hangar-cloud/hangar-skills
```

Then run `/mcp`, pick the `hangar` server and sign in: your browser opens Hangar, where you choose the workspace the agent acts in. Every call runs with your role, and every change takes a dry run first.

Codex, Cursor and Antigravity are in the [repository's README](../../README.md).

[Privacy policy](https://tryhangar.io/privacy) · [Terms](https://tryhangar.io/terms)
