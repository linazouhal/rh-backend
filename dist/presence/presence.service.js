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
exports.PresencesService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const presence_entity_1 = require("./presence.entity");
const user_entity_1 = require("../user/user.entity");
let PresencesService = class PresencesService {
    presenceRepo;
    userRepo;
    constructor(presenceRepo, userRepo) {
        this.presenceRepo = presenceRepo;
        this.userRepo = userRepo;
    }
    getToday() {
        const d = new Date();
        d.setHours(0, 0, 0, 0);
        return d;
    }
    async pointerArrival(userId) {
        const user = await this.userRepo.findOne({ where: { id: userId } });
        if (!user)
            throw new common_1.NotFoundException('Utilisateur introuvable');
        const today = this.getToday();
        const existing = await this.presenceRepo.findOne({
            where: {
                user: { id: userId },
                date: today,
            },
        });
        if (existing) {
            throw new common_1.BadRequestException('Présence déjà enregistrée aujourd’hui');
        }
        const now = new Date();
        const isLate = now.getHours() >= 9;
        const presence = this.presenceRepo.create({
            user,
            date: today,
            arrivalTime: now,
            status: isLate ? presence_entity_1.PresenceStatus.LATE : presence_entity_1.PresenceStatus.PRESENT,
        });
        return this.presenceRepo.save(presence);
    }
    async pointerDeparture(userId) {
        const today = this.getToday();
        const presence = await this.presenceRepo.findOne({
            where: {
                user: { id: userId },
                date: today,
            },
        });
        if (!presence) {
            throw new common_1.BadRequestException("Aucune arrivée aujourd'hui");
        }
        if (!presence.arrivalTime) {
            throw new common_1.BadRequestException("Aucune arrivée enregistrée");
        }
        if (presence.departureTime) {
            throw new common_1.BadRequestException('Départ déjà enregistré');
        }
        presence.departureTime = new Date();
        presence.duration = Math.floor((presence.departureTime.getTime() -
            presence.arrivalTime.getTime()) /
            60000);
        presence.status = presence_entity_1.PresenceStatus.COMPLETED;
        return this.presenceRepo.save(presence);
    }
    async getTodayPresence(userId) {
        return this.presenceRepo.findOne({
            where: {
                user: { id: userId },
                date: this.getToday(),
            },
        });
    }
    async getPresencesByUser(userId) {
        return this.presenceRepo.find({
            where: { user: { id: userId } },
            order: { date: 'DESC' },
        });
    }
    async getStats(userId) {
        const presences = await this.presenceRepo.find({
            where: { user: { id: userId } },
        });
        let totalMinutes = 0;
        let late = 0;
        presences.forEach((p) => {
            if (p.duration)
                totalMinutes += p.duration;
            if (p.status === presence_entity_1.PresenceStatus.LATE)
                late++;
        });
        return {
            days: presences.length,
            hours: Math.floor(totalMinutes / 60),
            late,
        };
    }
    async getPresencesForRH(date) {
        const targetDate = date
            ? new Date(date)
            : this.getToday();
        targetDate.setHours(0, 0, 0, 0);
        return this.presenceRepo
            .createQueryBuilder('p')
            .leftJoinAndSelect('p.user', 'u')
            .where(date
            ? 'p.date BETWEEN :start AND :end'
            : '1=1', date
            ? {
                start: new Date(`${date}T00:00:00`),
                end: new Date(`${date}T23:59:59`),
            }
            : {})
            .orderBy('p.arrivalTime', 'ASC')
            .getMany();
    }
    async getStatsForRH(date) {
        const presences = await this.getPresencesForRH(date);
        let present = 0;
        let late = 0;
        presences.forEach(p => {
            if (p.status === presence_entity_1.PresenceStatus.LATE)
                late++;
            else
                present++;
        });
        return {
            present,
            late,
            absent: 0,
        };
    }
};
exports.PresencesService = PresencesService;
exports.PresencesService = PresencesService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(presence_entity_1.Presences)),
    __param(1, (0, typeorm_1.InjectRepository)(user_entity_1.User)),
    __metadata("design:paramtypes", [typeorm_2.Repository,
        typeorm_2.Repository])
], PresencesService);
//# sourceMappingURL=presence.service.js.map