import axios, { AxiosInstance } from "axios";

interface KasApiResponse {
  response: {
    status: string;
    statuscode: number;
    output?: any;
  };
}

export class AllInklClient {
  private client: AxiosInstance;
  private username: string;
  private password: string;
  private apiUrl = "https://kasapi.kasserver.com/";

  constructor(username: string, password: string) {
    this.username = username;
    this.password = password;

    this.client = axios.create({
      baseURL: this.apiUrl,
      timeout: 30000,
    });
  }

  /**
   * Make authenticated request to KAS API
   */
  private async request(action: string, params: Record<string, any> = {}) {
    try {
      const response = await this.client.post<KasApiResponse>("", null, {
        params: {
          kas_login: this.username,
          kas_pass: this.password,
          kas_action: action,
          ...params,
        },
      });

      if (
        response.data.response.statuscode !== 200 &&
        response.data.response.statuscode !== 100
      ) {
        throw new Error(
          `KAS API Error: ${response.data.response.status} (Code: ${response.data.response.statuscode})`
        );
      }

      return response.data.response.output;
    } catch (error) {
      if (axios.isAxiosError(error)) {
        throw new Error(`all-inkl API request failed: ${error.message}`);
      }
      throw error;
    }
  }

  /**
   * List all FTP users for the account
   */
  async getFtpUsers() {
    return this.request("get_ftpusers");
  }

  /**
   * Get FTP access details for connection
   */
  async getFtpAccess(ftpUserId?: string) {
    const params = ftpUserId ? { ftp_user_id: ftpUserId } : {};
    return this.request("get_ftpaccess", params);
  }

  /**
   * List files in FTP directory
   * Note: This requires SSH/SFTP connection for actual file operations.
   * The API only provides account management. For file operations,
   * you'll need to use SFTP with credentials from getFtpAccess()
   */
  async listFiles(path: string) {
    // This is a placeholder - actual file listing requires SFTP
    return {
      status: "info",
      message:
        "Use SFTP with credentials from getFtpAccess() to list files",
      tip: 'Call "ftp_get_access" first to get connection details',
    };
  }

  /**
   * Upload file to FTP
   * Note: Requires SFTP client
   */
  async uploadFile(remotePath: string, fileContent: string) {
    return {
      status: "info",
      message: "File upload requires SFTP connection",
      note: "Use getFtpAccess() to get connection details and upload via SFTP client",
    };
  }

  /**
   * Delete file from FTP
   */
  async deleteFile(filePath: string) {
    return {
      status: "info",
      message: "File deletion requires SFTP connection",
      note: "Use getFtpAccess() to get connection details and delete via SFTP client",
    };
  }

  /**
   * Create directory on FTP
   */
  async createDirectory(directoryPath: string) {
    return {
      status: "info",
      message: "Directory creation requires SFTP connection",
      note: "Use getFtpAccess() to get connection details and create via SFTP client",
    };
  }

  /**
   * Create new FTP user
   */
  async createFtpUser(
    username: string,
    password: string,
    homedir: string,
    readonly: boolean = false
  ) {
    return this.request("add_ftpuser", {
      ftp_user: username,
      ftp_pass: password,
      ftp_homedir: homedir,
      ftp_readonly: readonly ? "Y" : "N",
    });
  }

  /**
   * Delete FTP user
   */
  async deleteFtpUser(ftpUserId: string) {
    return this.request("delete_ftpuser", {
      ftp_user_id: ftpUserId,
    });
  }

  /**
   * Change FTP password
   */
  async changeFtpPassword(ftpUserId: string, newPassword: string) {
    return this.request("change_ftpuser", {
      ftp_user_id: ftpUserId,
      ftp_pass: newPassword,
    });
  }
}
