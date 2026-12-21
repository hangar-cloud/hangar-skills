---
name: custom-domain
description: "Add a custom domain to a Hangar web service, give the person its DNS records and get its certificate. Use for domains, DNS and HTTPS."
---

# Put a service on your own domain

1. `addDomain` on a `web` service with `domain` (such as `shop.acme.com`, `acme.com` or `*.acme.com`). To send `www` to the apex, add both and give `www` a `redirectTo`.
2. `getDomain` answers `records`: the DNS records to make, exactly. Give them to the person, who makes them at their DNS provider; a domain another workspace holds also needs its TXT ownership record (`ownershipNeeded`).
3. Once they say the records are made, `verifyDomain` checks now instead of waiting for the next round. `getDomain`'s `state` and `problem` say what is still missing; the certificate is issued on its own once the DNS is right.

`listDomains` shows the service's names and what each still needs; `deleteDomain` removes one.

The tools named here are those of the `hangar` MCP server. Every change takes `dryRun`: try it first when the person has not asked for the change itself. An error carries a `code` and a `fix` that says what to do next.

If the `hangar` server is not connected, or answers that it needs authentication, ask the person to sign in to it: in Claude Code, `/mcp` and the `hangar` server; in Codex, `codex mcp login hangar`; Cursor and Antigravity ask when the plugin is added. Their browser opens Hangar, where they choose the workspace you act in.
