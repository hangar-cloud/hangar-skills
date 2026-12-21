/**
 * The marketplaces and the plugin hold together: every JSON file parses,
 * each agent's marketplace lists the plugin, its manifests share one name
 * and one version, every path they name exists, every MCP config is the
 * customer's MCP, and each skill is named after its folder and carries
 * its own steps.
 */
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

const MCP = "https://mcp.tryhangar.io";
const PLUGIN = "plugins/hangar";
const problems = [];
const json = (path) => {
	try {
		return JSON.parse(readFileSync(path, "utf8"));
	} catch (error) {
		problems.push(`${path}: ${error.message}`);
		return {};
	}
};
const exists = (from, path, what) => {
	if (!existsSync(join(from, path))) problems.push(`${what}: ${path} is missing`);
};

// Each agent's marketplace lists the plugin.
const listed = {
	".claude-plugin/marketplace.json": (p) => p.source,
	".cursor-plugin/marketplace.json": (p) => p.source,
	".agents/plugins/marketplace.json": (p) => p.source?.path,
};
for (const [path, sourceOf] of Object.entries(listed)) {
	const entries = json(path).plugins ?? [];
	const entry = entries.find((p) => p.name === "hangar");
	if (!entry) problems.push(`${path}: does not list hangar`);
	else if (join(sourceOf(entry) ?? "") !== join(PLUGIN)) {
		problems.push(`${path}: hangar's source is not ${PLUGIN}`);
	}
}

// Its manifests: one name, one version, and the paths they name.
const manifests = [".claude-plugin", ".codex-plugin", ".cursor-plugin", ".antigravity-plugin", ".grok-plugin"].map(
	(dir) => [`${PLUGIN}/${dir}/plugin.json`, json(`${PLUGIN}/${dir}/plugin.json`)],
);
const versions = new Set(manifests.map(([, m]) => m.version));
if (versions.size !== 1) problems.push(`the manifests' versions differ: ${[...versions].join(", ")}`);
for (const [path, manifest] of manifests) {
	if (manifest.name !== "hangar") problems.push(`${path}: named ${manifest.name}`);
	for (const ref of [manifest.skills, manifest.mcpServers, manifest.icon, manifest.logo, manifest.interface?.logo, manifest.interface?.composerIcon].flat()) {
		if (typeof ref === "string") exists(PLUGIN, ref, path);
	}
}

// Every MCP config is the customer's MCP.
for (const path of [".mcp.json", ".cursor-plugin/mcp.json", ".grok-plugin/mcp.json", "mcp_config.json"]) {
	const server = json(`${PLUGIN}/${path}`).mcpServers?.hangar;
	if ((server?.url ?? server?.serverUrl) !== MCP) problems.push(`${PLUGIN}/${path}: hangar is not ${MCP}`);
}

// Each skill points to its guide.
const skills = `${PLUGIN}/skills`;
for (const name of readdirSync(skills)) {
	const path = join(skills, name, "SKILL.md");
	if (!existsSync(path)) {
		problems.push(`${skills}/${name}: no SKILL.md`);
		continue;
	}
	const text = readFileSync(path, "utf8").replace(/\r\n/g, "\n");
	const front = /^---\n([\s\S]*?)\n---\n/.exec(text)?.[1] ?? "";
	const field = (key) => new RegExp(`^${key}: (.+)$`, "m").exec(front)?.[1];
	if (field("name") !== name) problems.push(`${path}: name is not ${name}`);
	// Quoted, so a ": " or a "#" in it is never read as YAML (the directory warns).
	const quoted = field("description") ?? "";
	if (!/^"[^"\\]*"$/.test(quoted)) problems.push(`${path}: description is not in double quotes`);
	const description = quoted.replace(/^"|"$/g, "");
	if (description.length < 40 || description.length > 1024) {
		problems.push(`${path}: description of ${description.length} characters`);
	}
	// The steps live in the skill: Anthropic's directory refuses a plugin
	// whose instructions are fetched from a server.
	const body = text.slice(text.indexOf("\n---\n", 4) + 5);
	if (!/^# .+/m.test(body) || body.length < 400) problems.push(`${path}: has no steps of its own`);
	if (/\bguide\b|hangar:\/\/guides/i.test(body)) problems.push(`${path}: sends the agent to a guide on the server`);
}

// Codex gets the server inline: Anthropic's directory refuses a plugin
// whose text names a settings file such as the root MCP config (v0.2.3).
const codex = json(`${PLUGIN}/.codex-plugin/plugin.json`).mcpServers;
if (typeof codex !== "object" || codex?.hangar?.url !== MCP) {
	problems.push(`${PLUGIN}/.codex-plugin/plugin.json: mcpServers is not hangar at ${MCP}, inline`);
}

// What the directory's check refuses in a plugin's text: install steps,
// shell commands, variables, settings file names, agent options.
const refused = [
	[/\$\{|\$[A-Z_]{2,}/, "a variable"],
	[/\.mcp\.json|mcp_config|settings\.json|CLAUDE\.md|AGENTS\.md/i, "a settings or agent file"],
	[/`\/[a-z-]+|codex mcp|claude plugin|--[a-z]/i, "an agent command or option"],
	[/\b(npm|npx|pnpm|yarn|pip|brew|curl|wget)\b|```(sh|bash|text)|"sh", "-c"/, "a shell or package manager command"],
	[/\binstall (it|hangar|the plugin)\b|\/plugin install/i, "an install step"],
	[/&#\d+;|window\.(top|parent|location)/, "a character code or address"],
	// v0.2.4 was refused for the variables skill alone, the one that said these.
	[/\bsecrets\b|environment variables|\bconfiguration\b|`env`|\.env\b/i, "a word read as a settings or credentials file"],
];
const texts = [`${PLUGIN}/README.md`, ...readdirSync(skills).map((name) => join(skills, name, "SKILL.md"))];
for (const path of texts.filter((p) => existsSync(p))) {
	const text = readFileSync(path, "utf8");
	for (const [pattern, what] of refused) {
		if (pattern.test(text)) problems.push(`${path}: has ${what} (${pattern.exec(text)[0]})`);
	}
}

if (problems.length) {
	console.error(problems.join("\n"));
	process.exit(1);
}
console.log("plugin ok");
