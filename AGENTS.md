# Agentes — hangar-skills

Plugins públicos do Hangar para agentes de código (Claude Code, Codex, Cursor, Antigravity e Grok): o MCP do cliente (`https://api.tryhangar.io/mcp`) e uma skill por guia do MCP. O repositório é o marketplace de cada agente (`.claude-plugin/`, `.cursor-plugin/` e `.agents/plugins/`); o plugin fica em `plugins/hangar/`, com um manifesto por agente.

- **It's a Plan:** projeto `PLAT`, label `hangar-skills` · [Repositórios](https://plan.bytewave.technology/engenharia/PLAT/docs/212) · [API, CLI e MCP](https://plan.bytewave.technology/engenharia/PLAT/docs/247)
- **Regras globais (PR, CI, docs):** leia `../AGENTS.md` (workspace local) ou [Como uma mudança entra](https://plan.bytewave.technology/engenharia/PLAT/docs/225) e [Como escrevemos](https://plan.bytewave.technology/engenharia/PLAT/docs/226).

## Regras específicas deste repositório

- **Público:** nada de endereço interno, segredo, nome de pessoa ou regra comercial. Textos em inglês.
- **As skills não têm texto próprio de tarefa:** cada uma diz quando entra e manda ler o guia do MCP de mesmo nome (`apps/api/src/http/guides.ts` no `hangar-product`). Guia novo ou renomeado no MCP = skill nova ou renomeada aqui.
- **Um plugin, vários manifestos:** mudou o plugin, suba `version` em todos os manifestos de `plugins/hangar/` juntos (o check confere); quem instalou só recebe a mudança com versão nova. O endereço do MCP é o mesmo em `.mcp.json`, `.cursor-plugin/mcp.json`, `.grok-plugin/mcp.json` e `mcp_config.json`.

## Validação local antes do push

- `node scripts/check.mjs` e `claude plugin validate .` (e `claude plugin validate plugins/hangar`).
