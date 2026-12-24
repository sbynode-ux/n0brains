// Assistants that can use our MCP address, read from the help pages on 2026-12-22 and 2026-12-24 (Claude: our own connector;
// Perplexity: its help centre). "app" ones take the address and then sign in; "config" ones read a file or a command. We have
// not connected every one of them ourselves, so the page says what their makers document.
export const APPS = [
  { name: "ChatGPT", how: "Plugins, plus button, Add custom MCP server", needs: "Business, Enterprise or Edu, on the web" },
  { name: "Claude", how: "Connectors, Add custom connector", needs: "claude.ai or the desktop app" },
  { name: "Gemini", how: "Settings, Connected Apps, Add a custom app", needs: "Personal account, 18+, US, on the web" },
  { name: "Grok", how: "grok.com/connectors, New Connector, Custom", needs: "Teams: an admin adds it" },
  { name: "Perplexity", how: "Plugins, Add custom, Add MCP connector, Remote", needs: "Paid plan" },
  { name: "Mistral Le Chat", how: "Connectors, Add Connector, Custom MCP Connector", needs: "Account owner or admin" },
  { name: "Microsoft Copilot Studio", how: "Tools, Add a tool, New tool, Model Context Protocol", needs: "Use the key, not the sign-in" },
  { name: "Amazon Quick", how: "Customize, Connectors, Create, Cloud connector, MCP", needs: "Enterprise plan" },
  { name: "Devin and Windsurf", how: "Customize, MCPs, New MCP", needs: "Sign-in or key" },
  { name: "Lovable", how: "Connectors, Add custom, MCP server", needs: "Sign-in or key" },
  { name: "Notion agents", how: "The agent's Tools and access", needs: "Business or Enterprise; an admin allows custom servers" },
  { name: "n8n", how: "MCP Client Tool node", needs: "Sign-in or key" },
  { name: "Make", how: "MCP Client, New MCP Server", needs: "Sign-in or key" },
  { name: "Zapier", how: "MCP Client app", needs: "Sign-in" },
];
export const CONFIG = ["Claude Code", "Cursor", "GitHub Copilot in VS Code", "Kiro", "JetBrains Junie", "Cline", "Continue", "Zed", "Goose", "OpenClaw", "Hermes"];
// Where the file or the command differs from the common one.
export const DIFFERENT = [
  { name: "Google Antigravity", what: "~/.gemini/config/mcp_config.json, with serverUrl in place of url" },
  { name: "Gemini CLI", what: "httpUrl in place of url" },
  { name: "Grok Build", what: "grok mcp add --transport http n0brains https://api.n0brains.com/mcp/ --header \"X-API-Key: YOUR_KEY\"" },
  { name: "OpenAI Codex", what: "config.toml: [mcp_servers.n0brains] with url = \"https://api.n0brains.com/mcp/\", then codex mcp login n0brains" },
  { name: "GitHub Copilot in VS Code", what: "servers in place of mcpServers, and \"type\": \"http\"" },
  { name: "Cline", what: "add \"type\": \"streamableHttp\"" },
  { name: "Zed", what: "context_servers in place of mcpServers" },
];
