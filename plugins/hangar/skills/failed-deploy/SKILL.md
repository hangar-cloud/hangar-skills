---
name: failed-deploy
description: "Find why a Hangar build or rollout failed, fix it and deploy again, or roll back to a release that worked. Use when a deploy is failed, stuck, or production must come back."
---

# Fix a deploy that failed

1. `getDeploy` says its `state` and why it failed or waits. `listDeploys` on the service finds it when you only know the service.
2. `getDeployLogs` gives the last `lines` (up to 5,000) of its build and pre-deploy command. The error is usually near the end.
3. Fix the cause in the code and push, or change what Hangar runs: `updateService` for `commands`, `ports` and `health`; `setServiceEnvVars` for a missing variable.
4. Deploy again with `createDeploy`: `latest: true` for the head of the branch, `commit` for a given sha, or `redeploy: true` for the running release with the values as they are now (no build). `cancelDeploy` stops one still in progress.
5. When production must come back first, `listReleases` says which earlier releases can be rolled back to, and `rollbackService` with `toRelease` goes back to one, with its image, values and configuration.

A service that deploys but crashes once it runs is in the `runtime-issues` skill.

The tools named here are those of the `hangar` MCP server. Every change takes `dryRun`: try it first when the person has not asked for the change itself. An error carries a `code` and a `fix` that says what to do next.

If the `hangar` server is not connected, or answers that it needs authentication, ask the person to sign in to it: in Claude Code, `/mcp` and the `hangar` server; in Codex, `codex mcp login hangar`; Cursor and Antigravity ask when the plugin is added. Their browser opens Hangar, where they choose the workspace you act in.
