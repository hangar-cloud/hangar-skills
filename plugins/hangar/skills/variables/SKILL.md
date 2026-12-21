---
name: variables
description: "Set or change the values a Hangar service runs with, plain or hidden, in shared groups or as references, and know when they reach what runs. Use for a service's or an environment's variables."
---

# Change the values a service runs with

- A service gets its environment's groups first, then its environment's variables, then its own; the later one wins.
- `setServiceEnvVars` sets a service's, `setEnvVars` an environment's. `values` maps each name to `{ value, kind }`, `kind` being `plain` or `secret`; a hidden value is never shown back, only that it is set. `purpose` says where a value goes: by default into the running process, or `file` and `build_arg` for a file and a build argument.
- With `apply` (the default), saving deploys again each service whose values changed, and the services that refer to them; `apply: false` saves for the next deploy.
- References: a value can be a dollar sign followed by a name in double braces. `{{api.NAME}}` after the dollar sign is the value `NAME` of the service `api` in the same environment, `{{db.DATABASE_URL}}` the address of the database `db`, `{{db.reports.DATABASE_URL}}` the address of its extra login `reports`. They are resolved when a release is made.
- Shared groups: `createEnvGroup` in a project, `setGroupVars` for its values, `attachEnvGroup` to an environment.
- `listServiceEnvVars` and `listEnvVars` read what is set; `deleteServiceEnvVar` and `deleteEnvVar` remove a name. Each change is a version: `listServiceEnvVersions` lists them.

The tools named here are those of the `hangar` MCP server. Every change takes `dryRun`: try it first when the person has not asked for the change itself. An error carries a `code` and a `fix` that says what to do next.

If the `hangar` server is not connected, or answers that it needs authentication, ask the person to connect it in their agent and sign in: their browser opens Hangar, where they choose the workspace you act in.
