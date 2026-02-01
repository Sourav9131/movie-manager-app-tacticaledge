import { MediaService } from './media.service';
import { CreateMediaDto } from './dto/create-media.dto';
import { QueryMediaDto } from './dto/query-media.dto';
export declare class MediaController {
    private readonly moviesService;
    constructor(moviesService: MediaService);
    create(createMovieDto: CreateMediaDto, user: any): Promise<import("./schemas/media.schema").MediaDocument>;
    findAll(queryDto: QueryMediaDto, user: any): Promise<{
        data: (import("mongoose").Document<unknown, {}, import("./schemas/media.schema").MediaDocument, {}, {}> & import("./schemas/media.schema").Media & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
            _id: import("mongoose").Types.ObjectId;
        }> & {
            __v: number;
        })[];
        meta: {
            total: number;
            page: number;
            limit: number;
            totalPages: number;
        };
    }>;
    findOne(id: string, user: any): Promise<import("./schemas/media.schema").MediaDocument>;
    update(id: string, updateMovieDto: any, user: any): Promise<import("./schemas/media.schema").MediaDocument>;
    remove(id: string, user: any): Promise<void>;
}
