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
exports.AnnouncementService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const announcements_entity_1 = require("./announcements.entity");
const user_entity_1 = require("../user/user.entity");
let AnnouncementService = class AnnouncementService {
    announcementRepo;
    userRepo;
    constructor(announcementRepo, userRepo) {
        this.announcementRepo = announcementRepo;
        this.userRepo = userRepo;
    }
    async create(dto) {
        const announcement = this.announcementRepo.create({
            title: dto.title,
            content: dto.content,
        });
        if (dto.targetEmail) {
            const user = await this.userRepo.findOne({
                where: { email: dto.targetEmail },
            });
            if (!user) {
                throw new common_1.NotFoundException('User avec cet email introuvable');
            }
            announcement.targetUser = user;
        }
        return this.announcementRepo.save(announcement);
    }
    async findForUser(userId) {
        return this.announcementRepo
            .createQueryBuilder('a')
            .leftJoin('a.targetUser', 'u')
            .where('u.id IS NULL OR u.id = :userId', { userId })
            .orderBy('a.id', 'DESC')
            .getMany();
    }
    async findAll() {
        return this.announcementRepo.find({
            relations: ['targetUser'],
            order: { id: 'DESC' },
        });
    }
};
exports.AnnouncementService = AnnouncementService;
exports.AnnouncementService = AnnouncementService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(announcements_entity_1.Announcement)),
    __param(1, (0, typeorm_1.InjectRepository)(user_entity_1.User)),
    __metadata("design:paramtypes", [typeorm_2.Repository,
        typeorm_2.Repository])
], AnnouncementService);
//# sourceMappingURL=announcements.service.js.map