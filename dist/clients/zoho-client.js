import axios from "axios";
export class ZohoClient {
    constructor(authToken, orgId) {
        this.apiBaseUrl = "https://mail.zoho.com/api/v1";
        this.authToken = authToken;
        this.orgId = orgId;
        this.client = axios.create({
            baseURL: this.apiBaseUrl,
            timeout: 30000,
            headers: {
                Authorization: `Zoho-oauthtoken ${authToken}`,
            },
        });
    }
    /**
     * List emails from a folder
     */
    async listMails(folderId, limit = 20) {
        try {
            const response = await this.client.get(`/messages`, {
                params: {
                    orgId: this.orgId,
                    folderId: folderId,
                    limit: limit,
                    sortOrder: "dateDesc",
                },
            });
            return {
                status: "success",
                count: response.data.messages?.length || 0,
                messages: response.data.messages || [],
            };
        }
        catch (error) {
            if (axios.isAxiosError(error)) {
                throw new Error(`Zoho Mail API error: ${error.response?.status} - ${error.response?.data?.message || error.message}`);
            }
            throw error;
        }
    }
    /**
     * Read a specific email
     */
    async readMail(messageId) {
        try {
            const response = await this.client.get(`/messages/${messageId}`, {
                params: {
                    orgId: this.orgId,
                },
            });
            return {
                status: "success",
                message: response.data.message || response.data,
            };
        }
        catch (error) {
            if (axios.isAxiosError(error)) {
                throw new Error(`Failed to read message: ${error.response?.data?.message || error.message}`);
            }
            throw error;
        }
    }
    /**
     * Send an email
     */
    async sendMail(params) {
        try {
            const mailData = {
                to: params.to,
                subject: params.subject,
                content: params.body,
            };
            if (params.cc) {
                Object.assign(mailData, { cc: params.cc });
            }
            if (params.bcc) {
                Object.assign(mailData, { bcc: params.bcc });
            }
            const response = await this.client.post(`/messages`, mailData, {
                params: {
                    orgId: this.orgId,
                },
            });
            return {
                status: "success",
                messageId: response.data.messageId,
                message: "Email sent successfully",
            };
        }
        catch (error) {
            if (axios.isAxiosError(error)) {
                throw new Error(`Failed to send email: ${error.response?.data?.message || error.message}`);
            }
            throw error;
        }
    }
    /**
     * Archive an email
     */
    async archiveMail(messageId) {
        try {
            // Archive typically means moving to a specific folder
            // This is a simplified implementation - adjust based on actual Zoho API
            const response = await this.client.put(`/messages/${messageId}`, {
                folder: "archive",
            }, {
                params: {
                    orgId: this.orgId,
                },
            });
            return {
                status: "success",
                message: "Email archived successfully",
            };
        }
        catch (error) {
            if (axios.isAxiosError(error)) {
                throw new Error(`Failed to archive email: ${error.response?.data?.message || error.message}`);
            }
            throw error;
        }
    }
    /**
     * Delete an email
     */
    async deleteMail(messageId) {
        try {
            await this.client.delete(`/messages/${messageId}`, {
                params: {
                    orgId: this.orgId,
                },
            });
            return {
                status: "success",
                message: "Email deleted successfully",
            };
        }
        catch (error) {
            if (axios.isAxiosError(error)) {
                throw new Error(`Failed to delete email: ${error.response?.data?.message || error.message}`);
            }
            throw error;
        }
    }
    /**
     * Get available folders
     */
    async getFolders() {
        try {
            const response = await this.client.get(`/folders`, {
                params: {
                    orgId: this.orgId,
                },
            });
            return {
                status: "success",
                folders: response.data.folders || [],
            };
        }
        catch (error) {
            if (axios.isAxiosError(error)) {
                throw new Error(`Failed to get folders: ${error.response?.data?.message || error.message}`);
            }
            throw error;
        }
    }
    /**
     * Search emails
     */
    async searchMails(query, folderId) {
        try {
            const params = {
                orgId: this.orgId,
                searchKey: query,
            };
            if (folderId) {
                params.folderId = folderId;
            }
            const response = await this.client.get(`/messages/search`, {
                params,
            });
            return {
                status: "success",
                count: response.data.messages?.length || 0,
                messages: response.data.messages || [],
            };
        }
        catch (error) {
            if (axios.isAxiosError(error)) {
                throw new Error(`Search failed: ${error.response?.data?.message || error.message}`);
            }
            throw error;
        }
    }
}
//# sourceMappingURL=zoho-client.js.map