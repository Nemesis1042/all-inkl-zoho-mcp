# All-inkl + Zoho Mail MCP Server

Ein MCP (Model Context Protocol) Server für die Integration von all-inkl FTP-Verwaltung und Zoho Mail in Claude.

## Features

### FTP-Verwaltung (all-inkl)
- ✅ Liste von FTP-Benutzern abrufen
- ✅ FTP-Zugangsdaten verwalten
- ✅ FTP-Benutzer erstellen/löschen
- ✅ Passwörter ändern
- 🔄 Datei-Operationen (Upload/Download/Delete) via SFTP

### Email-Management (Zoho Mail)
- ✅ Emails auflisten (nach Ordner)
- ✅ Emails lesen
- ✅ Emails versenden
- ✅ Emails archivieren
- ✅ Emails löschen
- ✅ Emails suchen
- ✅ Ordner verwalten

## Installation

### 1. Projekt klonen/setup
```bash
git clone <repo-url> all-inkl-zoho-mcp
cd all-inkl-zoho-mcp
npm install
```

### 2. Umgebungsvariablen einrichten
```bash
cp .env.example .env
```

Dann `.env` mit deinen Credentials füllen:

**All-inkl Credentials:**
- `ALLINKL_USERNAME`: Dein all-inkl KAS-Benutzername
- `ALLINKL_PASSWORD`: Dein all-inkl KAS-Passwort

**Zoho Mail Credentials:**
- `ZOHO_AUTH_TOKEN`: OAuth 2.0 Token von Zoho
- `ZOHO_ORG_ID`: Deine Zoho Organization ID

### 3. Build
```bash
npm run build
```

### 4. Server starten
```bash
npm run dev
```

## Tools verfügbar

### FTP Tools
- `ftp_list_files` - Dateien auflisten
- `ftp_upload_file` - Datei hochladen
- `ftp_delete_file` - Datei löschen
- `ftp_create_directory` - Ordner erstellen

### Email Tools
- `mail_list_mails` - Emails auflisten
- `mail_send` - Email versenden
- `mail_read` - Email lesen
- `mail_archive` - Email archivieren

## Lizenz

MIT
