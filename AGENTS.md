# Agentes — hangar-skills

Plugins públicos do Hangar para agentes de código (Claude Code, Codex, Cursor, Antigravity e Grok): o MCP do cliente (`https://mcp.tryhangar.io`) e uma skill por guia do MCP. O repositório é o marketplace de cada agente (`.claude-plugin/`, `.cursor-plugin/` e `.agents/plugins/`); o plugin fica em `plugins/hangar/`, com um manifesto por agente.

- **It's a Plan:** projeto `PLAT`, label `hangar-skills` · [Repositórios](https://plan.bytewave.technology/engenharia/PLAT/docs/212) · [API, CLI e MCP](https://plan.bytewave.technology/engenharia/PLAT/docs/247)
- **Regras globais (PR, CI, docs):** leia `../AGENTS.md` (workspace local) ou [Como uma mudança entra](https://plan.bytewave.technology/engenharia/PLAT/docs/225) e [Como escrevemos](https://plan.bytewave.technology/engenharia/PLAT/docs/226).

## Regras específicas deste repositório

- **Público:** nada de endereço interno, segredo, nome de pessoa ou regra comercial. Textos em inglês.
- **Cada skill traz os passos da sua tarefa:** o texto vem do guia de mesmo nome do MCP (`apps/api/src/http/guides.ts` no `hangar-product`), copiado para dentro do `SKILL.md`. A skill nunca manda o agente buscar instruções no servidor (`guide`, `hangar://guides/…`): o diretório da Anthropic recusa plugin que busca instruções num servidor (v0.2.2 foi recusada por isso). Guia novo, renomeado ou alterado no MCP = skill nova, renomeada ou alterada aqui, com versão nova.
- **Texto que o diretório aceita:** nenhum arquivo do plugin (skills, README, manifestos) traz passo de instalação, comando de shell ou de agente, nome de gerenciador de pacotes, variável com `$`, nome de arquivo de configuração ou de agente, nem código de caractere. A v0.2.3 foi recusada por isso. Por esse motivo o manifesto do Codex traz o servidor MCP escrito dentro dele, e as referências das skills se escrevem "um cifrão seguido de `{{api.NAME}}`". O `scripts/check.mjs` confere esses termos.
- **Um plugin, vários manifestos:** mudou o plugin, suba `version` em todos os manifestos de `plugins/hangar/` juntos (o check confere); quem instalou só recebe a mudança com versão nova. O endereço do MCP é o mesmo em `.mcp.json`, `.cursor-plugin/mcp.json`, `.grok-plugin/mcp.json` e `mcp_config.json`.

## Validação local antes do push

- `node scripts/check.mjs` e `claude plugin validate .` (e `claude plugin validate plugins/hangar`).
