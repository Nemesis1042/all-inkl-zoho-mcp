export declare class AllInklClient {
    private client;
    private username;
    private password;
    private apiUrl;
    constructor(username: string, password: string);
    /**
     * Make authenticated request to KAS API
     */
    private request;
    /**
     * List all FTP users for the account
     */
    getFtpUsers(): Promise<any>;
    /**
     * Get FTP access details for connection
     */
    getFtpAccess(ftpUserId?: string): Promise<any>;
    /**
     * List files in FTP directory
     * Note: This requires SSH/SFTP connection for actual file operations.
     * The API only provides account management. For file operations,
     * you'll need to use SFTP with credentials from getFtpAccess()
     */
    listFiles(path: string): Promise<{
        status: string;
        message: string;
        tip: string;
    }>;
    /**
     * Upload file to FTP
     * Note: Requires SFTP client
     */
    uploadFile(remotePath: string, fileContent: string): Promise<{
        status: string;
        message: string;
        note: string;
    }>;
    /**
     * Delete file from FTP
     */
    deleteFile(filePath: string): Promise<{
        status: string;
        message: string;
        note: string;
    }>;
    /**
     * Create directory on FTP
     */
    createDirectory(directoryPath: string): Promise<{
        status: string;
        message: string;
        note: string;
    }>;
    /**
     * Create new FTP user
     */
    createFtpUser(username: string, password: string, homedir: string, readonly?: boolean): Promise<any>;
    /**
     * Delete FTP user
     */
    deleteFtpUser(ftpUserId: string): Promise<any>;
    /**
     * Change FTP password
     */
    changeFtpPassword(ftpUserId: string, newPassword: string): Promise<any>;
}
//# sourceMappingURL=allinkl-client.d.ts.map