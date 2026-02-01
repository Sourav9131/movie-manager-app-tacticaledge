"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.MediaService = void 0;
const common_1 = require("@nestjs/common");
const mongoose_1 = require("@nestjs/mongoose");
const mongoose_2 = require("mongoose");
const media_schema_1 = require("./schemas/media.schema");
let MediaService = class MediaService {
    constructor(movieModel) {
        this.movieModel = movieModel;
    }
    async create(createMovieDto, userId) {
        const newMovie = new this.movieModel({
            ...createMovieDto,
            userId,
        });
        return newMovie.save();
    }
    async findAll(queryDto, userId) {
        const { page = 1, limit = 10, search, sortBy = 'createdAt', sortOrder = 'desc', } = queryDto;
        const query = { userId };
        if (search) {
            query.$or = [{ title: { $regex: search, $options: 'i' } }];
        }
        const skip = (page - 1) * limit;
        const sort = {
            [sortBy]: sortOrder === 'asc' ? 1 : -1,
        };
        const [movies, total] = await Promise.all([
            this.movieModel
                .find(query)
                .sort(sort)
                .skip(skip)
                .limit(limit)
                .exec(),
            this.movieModel.countDocuments(query).exec(),
        ]);
        return {
            data: movies,
            meta: {
                total,
                page,
                limit,
                totalPages: Math.ceil(total / limit),
            },
        };
    }
    async findOne(id, userId) {
        if (!mongoose_2.Types.ObjectId.isValid(id)) {
            throw new common_1.NotFoundException(`Invalid movie ID: ${id}`);
        }
        const movie = await this.movieModel.findById(id).exec();
        if (!movie) {
            throw new common_1.NotFoundException(`Movie with ID ${id} not found`);
        }
        if (movie.userId.toString() !== userId) {
            throw new common_1.ForbiddenException('You do not have permission to access this movie');
        }
        return movie;
    }
    async update(id, updateMovieDto, userId) {
        const movie = await this.findOne(id, userId);
        Object.assign(movie, updateMovieDto);
        return movie.save();
    }
    async remove(id, userId) {
        const movie = await this.findOne(id, userId);
        await movie.deleteOne();
    }
};
exports.MediaService = MediaService;
exports.MediaService = MediaService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, mongoose_1.InjectModel)(media_schema_1.Media.name)),
    __metadata("design:paramtypes", [mongoose_2.Model])
], MediaService);
//# sourceMappingURL=media.service.js.map