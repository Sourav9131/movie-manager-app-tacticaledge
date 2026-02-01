import { Model, Types } from 'mongoose';
import { Media, MediaDocument } from './schemas/media.schema';
import { CreateMediaDto } from './dto/create-media.dto';
import { UpdateMediaDto } from './dto/update-media.dto';
import { QueryMediaDto } from './dto/query-media.dto';
export declare class MediaService {
    private readonly movieModel;
    constructor(movieModel: Model<MediaDocument>);
    create(createMovieDto: CreateMediaDto, userId: string): Promise<MediaDocument>;
    findAll(queryDto: QueryMediaDto, userId: string): Promise<{
        data: (import("mongoose").Document<unknown, {}, MediaDocument, {}, {}> & Media & import("mongoose").Document<Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
            _id: Types.ObjectId;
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
    findOne(id: string, userId: string): Promise<MediaDocument>;
    update(id: string, updateMovieDto: UpdateMediaDto, userId: string): Promise<MediaDocument>;
    remove(id: string, userId: string): Promise<void>;
}
