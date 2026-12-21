---
name: databases-and-volumes
description: "Add a managed Postgres to a Hangar environment and connect a service to it, or attach a volume to a service and take snapshots. Use for databases, credentials and persistent disks."
---

# Add a database or a disk

## Postgres

1. `createDatabase` in the environment with a `name`, a Postgres major `version`, a `pg-*` `instanceType` the plan allows (`listInstanceTypes`) and `diskGb`. Pass `wait` to answer once it takes connections; `getDatabase` says how it is.
2. A service reaches it by reference: set `DATABASE_URL` to `${{db.DATABASE_URL}}` with `setServiceEnvVars`, `db` being the database's name. Hangar makes the login and password; they are never shown to you.
3. More credentials: `createDatabaseCredential` with a `name` and a `level` (`owner`, `readwrite` or `readonly`); a service refers to it as `${{db.<credential>.DATABASE_URL}}`. `rotateDatabaseCredential` changes its password and deploys again the services that use it, without downtime; the old login is revoked once none runs with it, 24 hours later at most. `revokePreviousDatabaseAccess` revokes it now, and `deleteDatabaseCredential` takes a credential away; with `dryRun` both say which services would stop connecting.
4. `queryDatabase` runs one SQL statement and only reads. With `readOnly: false` it writes: with a `propose` token, in a protected environment, that waits for a person's approval.

## Volumes

1. `attachVolume` on a `web` or `worker` service with `name`, `sizeGb` and `mountPath`. From then on the service runs one replica, deployed by recreate (a few seconds down).
2. `createVolumeSnapshot` takes a snapshot now; `listVolumeSnapshots` lists them; `restoreVolume` with a `snapshotId` makes a new volume from one and attaches it.

The tools named here are those of the `hangar` MCP server. Every change takes `dryRun`: try it first when the person has not asked for the change itself. An error carries a `code` and a `fix` that says what to do next.

If the `hangar` server is not connected, or answers that it needs authentication, ask the person to sign in to it: in Claude Code, `/mcp` and the `hangar` server; in Codex, `codex mcp login hangar`; Cursor and Antigravity ask when the plugin is added. Their browser opens Hangar, where they choose the workspace you act in.
