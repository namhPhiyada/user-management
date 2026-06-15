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
exports.UserRepository = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const user_entity_1 = require("../../domain/entities/user.entity");
let UserRepository = class UserRepository {
    constructor(userRepo) {
        this.userRepo = userRepo;
    }
    async create(userData) {
        const user = this.userRepo.create(userData);
        return this.userRepo.save(user);
    }
    async findById(id) {
        return this.userRepo.findOne({
            where: { id, deletedAt: (0, typeorm_2.IsNull)() },
        });
    }
    async findByEmail(email) {
        return this.userRepo.findOne({
            where: { email, deletedAt: (0, typeorm_2.IsNull)() },
        });
    }
    async search(query, start, limit) {
        const where = query
            ? [
                { name: (0, typeorm_2.ILike)(`%${query}%`), deletedAt: (0, typeorm_2.IsNull)() },
                { email: (0, typeorm_2.ILike)(`%${query}%`), deletedAt: (0, typeorm_2.IsNull)() },
            ]
            : { deletedAt: (0, typeorm_2.IsNull)() };
        return this.userRepo.findAndCount({
            where,
            skip: start,
            take: limit,
            order: { createdAt: 'DESC' },
        });
    }
    async update(id, data) {
        const user = await this.findById(id);
        if (!user)
            return null;
        Object.assign(user, data);
        return this.userRepo.save(user);
    }
    async softDelete(id) {
        const user = await this.findById(id);
        if (!user)
            return false;
        user.deletedAt = new Date();
        await this.userRepo.save(user);
        return true;
    }
};
exports.UserRepository = UserRepository;
exports.UserRepository = UserRepository = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(user_entity_1.User)),
    __metadata("design:paramtypes", [typeorm_2.Repository])
], UserRepository);
//# sourceMappingURL=user.repository.js.map