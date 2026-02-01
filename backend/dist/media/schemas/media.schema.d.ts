import { Document, Types } from 'mongoose';
export type MediaDocument = Media & Document;
export declare class Media {
    title: string;
    publishingYear: number;
    poster: string;
    userId: Types.ObjectId;
    createdAt?: Date;
    updatedAt?: Date;
}
export declare const MediaSchema: import("mongoose").Schema<Media, import("mongoose").Model<Media, any, any, any, Document<unknown, any, Media, any, {}> & Media & {
    _id: Types.ObjectId;
} & {
    __v: number;
}, any>, {}, {}, {}, {}, import("mongoose").DefaultSchemaOptions, Media, Document<unknown, {}, import("mongoose").FlatRecord<Media>, {}, import("mongoose").ResolveSchemaOptions<import("mongoose").DefaultSchemaOptions>> & import("mongoose").FlatRecord<Media> & {
    _id: Types.ObjectId;
} & {
    __v: number;
}>;
