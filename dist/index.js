import { Server } from "@modelcontextprotocol/sdk/server/index.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { CallToolRequestSchema, ListToolsRequestSchema } from "@modelcontextprotocol/sdk/types.js";
import { AllInklClient } from "./clients/allinkl-client.js";
import { ZohoClient } from "./clients/zoho-client.js";
import { registerFTPTools } from "./tools/ftp-tools.js";
import { registerMailTools } from "./tools/mail-tools.js";
const server = new Server({
    name: "all-inkl-zoho-mcp",
    version: "1.0.0",
}, {
    capabilities: {},
});
// Initialize API clients
const allinklClient = new AllInklClient(process.env.ALLINKL_USERNAME || "", process.env.ALLINKL_PASSWORD || "");
const zohoClient = new ZohoClient(process.env.ZOHO_AUTH_TOKEN || "", process.env.ZOHO_ORG_ID || "");
// Register tools
registerFTPTools(server, allinklClient);
registerMailTools(server, zohoClient);
// Handle tool listing
server.setRequestHandler(ListToolsRequestSchema, async () => {
    return {
        tools: [
            // FTP Tools
            {
                name: "ftp_list_files",
                description: "List files and directories in FTP account",
                inputSchema: {
                    type: "object",
                    properties: {
                        path: {
                            type: "string",
                            description: "Directory path (e.g., '/public_html' or '/www')",
                        },
                    },
                    required: ["path"],
                },
            },
            {
                name: "ftp_upload_file",
                description: "Upload a file to FTP server",
                inputSchema: {
                    type: "object",
                    properties: {
                        remote_path: {
                            type: "string",
                            description: "Destination path on FTP server",
                        },
                        file_content: {
                            type: "string",
                            description: "File content (base64 encoded for binary)",
                        },
                    },
                    required: ["remote_path", "file_content"],
                },
            },
            {
                name: "ftp_delete_file",
                description: "Delete a file from FTP server",
                inputSchema: {
                    type: "object",
                    properties: {
                        file_path: {
                            type: "string",
                            description: "Full path to file to delete",
                        },
                    },
                    required: ["file_path"],
                },
            },
            {
                name: "ftp_create_directory",
                description: "Create a new directory on FTP server",
                inputSchema: {
                    type: "object",
                    properties: {
                        directory_path: {
                            type: "string",
                            description: "Full path for new directory",
                        },
                    },
                    required: ["directory_path"],
                },
            },
            // Mail Tools
            {
                name: "mail_list_mails",
                description: "List emails from Zoho Mail inbox or folder",
                inputSchema: {
                    type: "object",
                    properties: {
                        folder_id: {
                            type: "string",
                            description: "Folder ID (e.g., 'INBOX', 'DRAFTS')",
                        },
                        limit: {
                            type: "number",
                            description: "Number of emails to retrieve (default: 20)",
                        },
                    },
                    required: ["folder_id"],
                },
            },
            {
                name: "mail_send",
                description: "Send an email via Zoho Mail",
                inputSchema: {
                    type: "object",
                    properties: {
                        to: {
                            type: "string",
                            description: "Recipient email address",
                        },
                        subject: {
                            type: "string",
                            description: "Email subject",
                        },
                        body: {
                            type: "string",
                            description: "Email body (HTML or plain text)",
                        },
                        cc: {
                            type: "string",
                            description: "CC recipients (optional, comma-separated)",
                        },
                        bcc: {
                            type: "string",
                            description: "BCC recipients (optional, comma-separated)",
                        },
                    },
                    required: ["to", "subject", "body"],
                },
            },
            {
                name: "mail_read",
                description: "Read a specific email from Zoho Mail",
                inputSchema: {
                    type: "object",
                    properties: {
                        message_id: {
                            type: "string",
                            description: "Message ID to retrieve",
                        },
                    },
                    required: ["message_id"],
                },
            },
            {
                name: "mail_archive",
                description: "Archive an email",
                inputSchema: {
                    type: "object",
                    properties: {
                        message_id: {
                            type: "string",
                            description: "Message ID to archive",
                        },
                    },
                    required: ["message_id"],
                },
            },
        ],
    };
});
// Handle tool execution
server.setRequestHandler(CallToolRequestSchema, async (request) => {
    const { name, arguments: args } = request.params;
    const toolArgs = args || {};
    try {
        // FTP operations
        if (name === "ftp_list_files") {
            const result = await allinklClient.listFiles(toolArgs.path);
            return {
                content: [{ type: "text", text: JSON.stringify(result, null, 2) }],
            };
        }
        if (name === "ftp_upload_file") {
            const result = await allinklClient.uploadFile(toolArgs.remote_path, toolArgs.file_content);
            return {
                content: [{ type: "text", text: JSON.stringify(result, null, 2) }],
            };
        }
        if (name === "ftp_delete_file") {
            const result = await allinklClient.deleteFile(toolArgs.file_path);
            return {
                content: [{ type: "text", text: JSON.stringify(result, null, 2) }],
            };
        }
        if (name === "ftp_create_directory") {
            const result = await allinklClient.createDirectory(toolArgs.directory_path);
            return {
                content: [{ type: "text", text: JSON.stringify(result, null, 2) }],
            };
        }
        // Mail operations
        if (name === "mail_list_mails") {
            const result = await zohoClient.listMails(toolArgs.folder_id, toolArgs.limit || 20);
            return {
                content: [{ type: "text", text: JSON.stringify(result, null, 2) }],
            };
        }
        if (name === "mail_send") {
            const result = await zohoClient.sendMail({
                to: toolArgs.to,
                subject: toolArgs.subject,
                body: toolArgs.body,
                cc: toolArgs.cc || undefined,
                bcc: toolArgs.bcc || undefined,
            });
            return {
                content: [{ type: "text", text: JSON.stringify(result, null, 2) }],
            };
        }
        if (name === "mail_read") {
            const result = await zohoClient.readMail(toolArgs.message_id);
            return {
                content: [{ type: "text", text: JSON.stringify(result, null, 2) }],
            };
        }
        if (name === "mail_archive") {
            const result = await zohoClient.archiveMail(toolArgs.message_id);
            return {
                content: [{ type: "text", text: JSON.stringify(result, null, 2) }],
            };
        }
        return {
            content: [{ type: "text", text: `Unknown tool: ${name}` }],
            isError: true,
        };
    }
    catch (error) {
        return {
            content: [
                {
                    type: "text",
                    text: `Error executing ${name}: ${error instanceof Error ? error.message : String(error)}`,
                },
            ],
            isError: true,
        };
    }
});
// Start server
const transport = new StdioServerTransport();
server.connect(transport);
console.error("all-inkl-zoho-mcp server started");
//# sourceMappingURL=index.js.map