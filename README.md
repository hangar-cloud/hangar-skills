# Hangar Skills

Agent skills and plugins for [Hangar](https://tryhangar.io), for Claude Code, OpenAI Codex, Cursor and Google Antigravity. Each plugin brings:

- **Hangar's hosted MCP server** at `https://api.tryhangar.io/mcp`: the agent deploys, follows builds, reads logs and metrics, changes variables, domains, databases and volumes, finds why a CI job failed and rolls back, with your role and nothing more. You sign in with your browser and pick the workspace it acts in.
- **Skills**, one per task, that the agent loads when the task asks for them. Each points to the guide the MCP server keeps for that task, so the steps stay in step with the API.

| Skill | When |
| --- | --- |
| [`start`](plugins/hangar/skills/start/SKILL.md) | First steps: what the token can do and what this repository deploys to |
| [`deploy-from-scratch`](plugins/hangar/skills/deploy-from-scratch/SKILL.md) | Nothing on Hangar deploys from this repository yet |
| [`failed-deploy`](plugins/hangar/skills/failed-deploy/SKILL.md) | A build or rollout failed, or production must come back |
| [`runtime-issues`](plugins/hangar/skills/runtime-issues/SKILL.md) | A running service errors, crashes, is slow or runs out of memory |
| [`variables`](plugins/hangar/skills/variables/SKILL.md) | Variables, secrets, shared groups and references |
| [`custom-domain`](plugins/hangar/skills/custom-domain/SKILL.md) | Your own domain, its DNS records and certificate |
| [`databases-and-volumes`](plugins/hangar/skills/databases-and-volumes/SKILL.md) | A managed Postgres, its credentials, a volume and its snapshots |
| [`ci-runners`](plugins/hangar/skills/ci-runners/SKILL.md) | GitHub Actions jobs on Hangar's runners, and the ones that fail |

## Install

### Claude Code

```text
/plugin install hangar --marketplace hangar-cloud/hangar-skills
```

On a Claude Code older than 2.1.275, add the marketplace first:

```text
/plugin marketplace add hangar-cloud/hangar-skills
/plugin install hangar@hangar-skills
/reload-plugins
```

Then run `/mcp`, pick the `hangar` server and authenticate. To share it with your team, install it with `--scope project` from a shell (`claude plugin install hangar@hangar-skills --scope project`): it goes in `.claude/settings.json`, and each person signs in as themselves.

- Plugin manifest: [`plugins/hangar/.claude-plugin/plugin.json`](plugins/hangar/.claude-plugin/plugin.json)
- Marketplace: [`.claude-plugin/marketplace.json`](.claude-plugin/marketplace.json)

### OpenAI Codex

1. Open Codex and select **Plugins** in the sidebar.
2. Open the **More** dropdown and click **Add more**.
3. Enter `hangar-cloud/hangar-skills` as the marketplace source, and install **Hangar**.
4. Connect your Hangar account when prompted.

- Plugin manifest: [`plugins/hangar/.codex-plugin/plugin.json`](plugins/hangar/.codex-plugin/plugin.json)
- Marketplace: [`.agents/plugins/marketplace.json`](.agents/plugins/marketplace.json)

### Cursor

1. Open **Settings** and select **Plugins**.
2. Paste `https://github.com/hangar-cloud/hangar-skills` in the **Search or Paste Link** input.
3. Click the Hangar plugin, then **Add to Cursor**, and sign in when asked.

- Plugin manifest: [`plugins/hangar/.cursor-plugin/plugin.json`](plugins/hangar/.cursor-plugin/plugin.json)
- Marketplace: [`.cursor-plugin/marketplace.json`](.cursor-plugin/marketplace.json)

### Google Antigravity

1. Click **Customizations** in the sidebar, then select **Plugins**.
2. Click **+ Install from URL** and enter `https://github.com/hangar-cloud/hangar-skills`.
3. Connect your Hangar account when prompted.

- Plugin manifest: [`plugins/hangar/.antigravity-plugin/plugin.json`](plugins/hangar/.antigravity-plugin/plugin.json)
- MCP config: [`plugins/hangar/mcp_config.json`](plugins/hangar/mcp_config.json)

### Any other agent

Add the MCP server `https://api.tryhangar.io/mcp` (Streamable HTTP, OAuth) and copy the skills from [`plugins/hangar/skills`](plugins/hangar/skills) where your agent reads skills. The full setup, for any agent, is at [tryhangar.io/agents](https://tryhangar.io/agents).

## Without a browser

On a CI runner or a remote machine, create a token in the Hangar console, scoped to what the job needs, and add the server yourself with the header `Authorization: Bearer <token>` instead of signing in.

## Code mode

For an agent that would rather write a short script than call one tool at a time, the server has a code mode at `https://api.tryhangar.io/mcp?mode=code`, with `search` and `execute`. See [the MCP docs](https://tryhangar.io/docs/mcp).

## How it is safe

Every call runs as you, with your role in the workspace you picked, and the audit log records it with the agent and the tool. Every change takes a dry run first, and at the `propose` level a destructive action becomes a proposal a person approves. More in [the MCP docs](https://tryhangar.io/docs/mcp).

## License

[MIT](LICENSE)
