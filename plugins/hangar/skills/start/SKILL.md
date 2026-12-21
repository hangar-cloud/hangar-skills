---
name: start
description: "Start working with Hangar from this repository: what the connected token can do, how Hangar is laid out, and which service this repository deploys to. Use first in a session that touches Hangar, or when unsure where to begin."
---

# Start here

1. Call `getToken`: it says your workspace, your scope (the whole workspace, a project or an environment) and your level. `read` only reads; `operate` changes; `propose` changes too, but a destructive call becomes a proposal a person approves.
2. Hangar is laid out as workspace → project → environment (production, staging…) → service. A service is `web` (public on its domains), `private` (reached only inside its environment), `worker` (no port) or `cron` (runs on a schedule). Databases and volumes belong to an environment too.
3. Find what the repository you work in deploys to: `listServices` for the workspace, then `getServiceGit` on each service that builds from Git says its repository, branch and root directory. Compare with `git remote get-url origin`.
4. Nothing deploys from it yet? Use the `deploy-from-scratch` skill.

Before you size anything, `getEntitlements` says what the workspace's plan allows, `listInstanceTypes` what each size gives and `listRegions` where things can run.

Members, invites, API tokens, approving proposals, the plan, the trial and the card stay with people: send the person to the console for them.

The tools named here are those of the `hangar` MCP server. Every change takes `dryRun`: try it first when the person has not asked for the change itself. An error carries a stable `code` and a `fix` that says what to do next.

If the `hangar` server is not connected, or answers that it needs authentication, ask the person to sign in to it: in Claude Code, `/mcp` and the `hangar` server; in Codex, `codex mcp login hangar`; Cursor and Antigravity ask when the plugin is added. Their browser opens Hangar, where they choose the workspace you act in.
