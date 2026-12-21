---
name: deploy-from-scratch
description: "Deploy a GitHub repository to Hangar for the first time: the GitHub connection, the project, the service, its variables and its first deploy. Use when nothing on Hangar deploys from this repository yet."
---

# Deploy a repository for the first time

1. **The repository.** `listGitConnections` lists the workspace's GitHub installations; `listGitRepositories` on one says what it sees. If the repository is not there, give the person the link from `getGitHubInstallUrl` to open (an admin installs the Hangar GitHub App and picks the repositories), wait until they say it is done, and look again.
2. **The project.** `createProject` with a name and one of `listRegions`; it is born with its `production` environment (`listEnvironments`).
3. **The service.** `createService` in that environment with `kind` and `source` `{ type: "git", repository, branch }`, and an `instanceType` the plan allows. Then `setServiceGit` with the connection's `connectionId`, the `repository` and, in a monorepo, its `rootDirectory`; with `autoDeploy` on, each push to the branch deploys.
4. **Its variables.** `setServiceEnvVars` with `values`, each `{ value, kind }` where `kind` is `plain` or `secret` (a secret's value never comes back). Send `apply: false` before the first deploy, so saving deploys nothing yet. Another service of the environment is referred to as `${{api.NAME}}`, a database as `${{db.DATABASE_URL}}`.
5. **The first deploy.** `createDeploy` with `latest: true` builds the head of the branch. Pass `wait` (seconds) to block on it, or follow it with `getDeploy` until its `state` is `live` or `failed`. A failure: Use the `failed-deploy` skill.
6. **Its address.** `listDomains` gives the service's own name under the apps domain; your own domain is in the `custom-domain` skill.

From an image instead of a repository: `source` is `{ type: "image", image }`; by digest it is the first release at once, by tag it waits for `createDeploy` with `image`.

The tools named here are those of the `hangar` MCP server. Every change takes `dryRun`: try it first when the person has not asked for the change itself. An error carries a `code` and a `fix` that says what to do next.

If the `hangar` server is not connected, or answers that it needs authentication, ask the person to sign in to it: in Claude Code, `/mcp` and the `hangar` server; in Codex, `codex mcp login hangar`; Cursor and Antigravity ask when the plugin is added. Their browser opens Hangar, where they choose the workspace you act in.
