// Assistants that can use our MCP address, read from the help pages on 2026-12-22 (Claude: our own connector; Perplexity: a partner's
// guide). "app" ones take the address and then sign in; "config" ones read a file with a key in it. We have not
// connected every one of them ourselves, so the page says what their makers document.
export const APPS = [
  { name: "ChatGPT", how: "Plugins, plus button, Add custom MCP server", needs: "Business, Enterprise or Edu, on the web" },
  { name: "Claude", how: "Connectors, Add custom connector", needs: "claude.ai or the desktop app" },
  { name: "Gemini", how: "Settings, Connected Apps, Add a custom app", needs: "Personal account, 18+, US, on the web" },
  { name: "Grok", how: "grok.com/connectors, New Connector, Custom", needs: "Teams: an admin adds it" },
  { name: "Perplexity", how: "All settings, Connectors, Custom connector", needs: "Paid plan" },
  { name: "Mistral Le Chat", how: "Connectors, Add Connector, Custom MCP Connector", needs: "Account owner or admin" },
];
export const CONFIG = ["Claude Code", "Cursor", "GitHub Copilot in VS Code", "Gemini CLI", "Cline", "Continue", "OpenClaw", "Hermes"];
