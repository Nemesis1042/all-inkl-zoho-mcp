interface SendMailParams {
    to: string;
    subject: string;
    body: string;
    cc?: string;
    bcc?: string;
}
export declare class ZohoClient {
    private client;
    private authToken;
    private orgId;
    private apiBaseUrl;
    constructor(authToken: string, orgId: string);
    /**
     * List emails from a folder
     */
    listMails(folderId: string, limit?: number): Promise<{
        status: string;
        count: any;
        messages: any;
    }>;
    /**
     * Read a specific email
     */
    readMail(messageId: string): Promise<{
        status: string;
        message: any;
    }>;
    /**
     * Send an email
     */
    sendMail(params: SendMailParams): Promise<{
        status: string;
        messageId: any;
        message: string;
    }>;
    /**
     * Archive an email
     */
    archiveMail(messageId: string): Promise<{
        status: string;
        message: string;
    }>;
    /**
     * Delete an email
     */
    deleteMail(messageId: string): Promise<{
        status: string;
        message: string;
    }>;
    /**
     * Get available folders
     */
    getFolders(): Promise<{
        status: string;
        folders: any;
    }>;
    /**
     * Search emails
     */
    searchMails(query: string, folderId?: string): Promise<{
        status: string;
        count: any;
        messages: any;
    }>;
}
export {};
//# sourceMappingURL=zoho-client.d.ts.map