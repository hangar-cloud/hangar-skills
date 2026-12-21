---
name: ai-sandboxes
description: "Run an AI agent's commands in a Hangar sandbox: a closed microVM with its own /workspace. Make, start, stop and delete one, open its network, run commands and move files through its stream. Use for AI sandboxes and code an agent writes."
---

# Run an AI agent's commands in a sandbox

1. `createSandbox` in an environment with a `name`, an `image` by digest (`ghcr.io/hangar-cloud/sandbox@sha256:…` or one built on it), an `sbx-*` `instanceType` the plan allows (`getEntitlements` lists `sandboxes.instanceTypes.allowed`) and `volumeGb`. Pass `wait` to answer once its agent takes commands.
2. It is billed while on, for the vCPUs and GiB its size reserves. It stops after `maxOnSecs` on (an hour when left out) or `idleSecs` unused (ten minutes when left out); its stop reason says which. `startSandbox` brings it back clean, with what was written in /workspace.
3. Its network is closed: `egress.allowHosts` (`api.example.com:443`) and `egress.allowCidrs` open what it may reach. Private networks and port 25 never are.
4. `openSandboxStream` with one of exec, readFile, writeFile or listFiles answers a one-use ticket: the `url` is a WebSocket at the region's gateway, to open within a minute, that speaks `hangar.sandbox.v1`. A tool here does not run the command itself.
5. `stopSandbox` when the work is done; `deleteSandbox` with `confirm` (its name) takes it away, and its /workspace too only with `deleteVolume`.

How many run at once is the plan's (`sandboxes.concurrent.max`, in every region together); past it, `createSandbox` and `startSandbox` are refused until one stops.

The tools named here are those of the `hangar` MCP server. Every change takes `dryRun`: try it first when the person has not asked for the change itself. An error carries a `code` and a `fix` that says what to do next.

If the `hangar` server is not connected, or answers that it needs authentication, ask the person to connect it in their agent and sign in: their browser opens Hangar, where they choose the workspace you act in.
