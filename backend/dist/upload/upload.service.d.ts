import { ConfigService } from '@nestjs/config';
export declare class UploadService {
    private configService;
    private uploadPath;
    constructor(configService: ConfigService);
    private ensureUploadDirectory;
    uploadFile(file: Express.Multer.File): Promise<{
        url: string;
        filename: string;
    }>;
    deleteFile(filename: string): Promise<void>;
}
