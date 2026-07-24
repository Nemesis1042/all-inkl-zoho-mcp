# Integration mit Claude

Dieser MCP-Server lässt sich mit verschiedenen Claude-Produkten nutzen.

## 1. Claude Desktop App

### Installation

1. **Server bauen:**
```bash
npm install
npm run build
```

2. **Claude Desktop Konfiguration bearbeiten:**

**macOS/Linux:**
```bash
nano ~/.config/Claude/claude_desktop_config.json
```

**Windows:**
```
C:\Users\[YourUsername]\AppData\Roaming\Claude\claude_desktop_config.json
```

3. **Folgende Config einfügen:**

```json
{
  "mcpServers": {
    "all-inkl-zoho": {
      "command": "node",
      "args": ["/path/to/all-inkl-zoho-mcp/dist/index.js"],
      "env": {
        "ALLINKL_USERNAME": "your_kas_username",
        "ALLINKL_PASSWORD": "your_kas_password",
        "ZOHO_AUTH_TOKEN": "your_zoho_token",
        "ZOHO_ORG_ID": "your_org_id"
      }
    }
  }
}
```

**Wichtig:** Ersetze die Pfade und Credentials!

4. **Claude Desktop neustarten**

5. **Tools sollten jetzt verfügbar sein!** ✅

## 2. Claude API (Programmtisch)

Du kannst den Server auch via API mit Claude nutzen:

```typescript
import Anthropic from "@anthropic-ai/sdk";

const client = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY,
});

// Tool-Definitions abrufen vom MCP Server
const tools = [
  {
    name: "ftp_list_files",
    description: "List files in FTP directory",
    input_schema: {
      type: "object",
      properties: {
        path: { type: "string" },
      },
      required: ["path"],
    },
  },
  // ... weitere Tools
];

const response = await client.messages.create({
  model: "claude-3-5-sonnet-20241022",
  max_tokens: 1024,
  tools: tools,
  messages: [
    {
      role: "user",
      content: "Liste meine Dateien auf /public_html auf",
    },
  ],
});
```

## 3. Claude Code (CLI)

Mit Claude Code kannst du den Server lokal laufen lassen:

```bash
# Server im Hintergrund starten
node dist/index.js &

# Dann Claude Code verwenden
claude code --mcp-server "all-inkl-zoho"
```

## 4. Cowork Mode (diese App)

Der Server läuft bereits! Du kannst damit:

```
- Anfragen rauschicken: mail_send()
- Anfragen lesen: mail_read()
- Website-Dateien verwalten: ftp_upload_file()
```

## Environment Variables

Sicher speichern (nicht in `.env` ins Git!):

**Option 1: `.env` Datei (lokal nur)**
```
ALLINKL_USERNAME=xxx
ALLINKL_PASSWORD=xxx
ZOHO_AUTH_TOKEN=xxx
ZOHO_ORG_ID=xxx
```

**Option 2: System Environment (sicherer)**
```bash
export ALLINKL_USERNAME="xxx"
export ALLINKL_PASSWORD="xxx"
export ZOHO_AUTH_TOKEN="xxx"
export ZOHO_ORG_ID="xxx"
```

**Option 3: Claude Desktop Config (verschlüsselt)**
Im `claude_desktop_config.json` (Windows verschlüsselt diese)

## Testing

### Mit MCP Inspector
```bash
npx @modelcontextprotocol/inspector node dist/index.js
```

Öffne http://localhost:5000 im Browser

### Mit Claude Desktop
Öffne die Entwickler-Konsole:
- macOS: `Cmd + Option + I`
- Windows: `Ctrl + Shift + I`

Dort solltest du die verfügbaren Tools sehen.

## Troubleshooting

**"MCP Server nicht verbunden"**
- Pfad in config korrekt?
- `npm run build` ausgeführt?
- Server läuft? (Port nicht blockiert)

**"Authentifizierung fehlgeschlagen"**
- Credentials in `.env` oder Config korrekt?
- all-inkl KAS-Benutzername (nicht Email)?
- Zoho OAuth Token noch gültig?

**"Tools nicht sichtbar"**
- Claude Desktop neustarten
- Browser Cache leeren
- Server-Logs prüfen: `npm run dev`

## Next Steps

1. ✅ Server gebaut
2. ⏳ In Claude Desktop integrieren
3. ⏳ Erste Anfrage testen
4. 🎉 Automatisierung starten!

