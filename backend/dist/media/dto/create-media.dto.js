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
Object.defineProperty(exports, "__esModule", { value: true });
exports.CreateMediaDto = void 0;
const class_validator_1 = require("class-validator");
const swagger_1 = require("@nestjs/swagger");
const class_transformer_1 = require("class-transformer");
class CreateMediaDto {
}
exports.CreateMediaDto = CreateMediaDto;
__decorate([
    (0, swagger_1.ApiProperty)({
        example: 'The Shawshank Redemption',
        description: 'Movie title',
    }),
    (0, class_validator_1.IsString)({ message: 'Title must be a string' }),
    (0, class_validator_1.IsNotEmpty)({ message: 'Title is required' }),
    __metadata("design:type", String)
], CreateMediaDto.prototype, "title", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        example: 1994,
        description: 'Year the movie was published',
        minimum: 1800,
        maximum: 2100,
    }),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsNumber)({}, { message: 'Publishing year must be a number' }),
    (0, class_validator_1.IsNotEmpty)({ message: 'Publishing year is required' }),
    (0, class_validator_1.Min)(1800, { message: 'Publishing year must be at least 1800' }),
    (0, class_validator_1.Max)(2100, { message: 'Publishing year cannot exceed 2100' }),
    __metadata("design:type", Number)
], CreateMediaDto.prototype, "publishingYear", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        example: 'https://example.com/poster.jpg',
        description: 'URL to the movie poster image',
    }),
    (0, class_validator_1.IsString)({ message: 'Poster must be a string' }),
    (0, class_validator_1.IsNotEmpty)({ message: 'Poster is required' }),
    __metadata("design:type", String)
], CreateMediaDto.prototype, "poster", void 0);
//# sourceMappingURL=create-media.dto.js.map