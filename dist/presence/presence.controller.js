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
exports.PresencesController = void 0;
const common_1 = require("@nestjs/common");
const presence_service_1 = require("./presence.service");
const jwt_auth_guard_1 = require("../auth/jwt-auth.guard");
const common_2 = require("@nestjs/common");
let PresencesController = class PresencesController {
    service;
    constructor(service) {
        this.service = service;
    }
    arrival(req) {
        console.log("USER ID:", req.user.id);
        return this.service.pointerArrival(req.user.id);
    }
    departure(req) {
        return this.service.pointerDeparture(req.user.id);
    }
    today(req) {
        return this.service.getTodayPresence(req.user.id);
    }
    history(req) {
        return this.service.getPresencesByUser(req.user.id);
    }
    stats(req) {
        return this.service.getStats(req.user.id);
    }
    getAllForRH(req) {
        if (req.user.role !== 'HR') {
            throw new common_2.ForbiddenException('Accès refusé');
        }
        return this.service.getPresencesForRH(req.query.date);
    }
    getStatsRH(req) {
        if (req.user.role !== 'HR') {
            throw new common_2.ForbiddenException('Accès refusé');
        }
        return this.service.getStatsForRH(req.query.date);
    }
};
exports.PresencesController = PresencesController;
__decorate([
    (0, common_1.Post)('arrival'),
    __param(0, (0, common_1.Req)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], PresencesController.prototype, "arrival", null);
__decorate([
    (0, common_1.Post)('departure'),
    __param(0, (0, common_1.Req)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], PresencesController.prototype, "departure", null);
__decorate([
    (0, common_1.Get)('today'),
    __param(0, (0, common_1.Req)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], PresencesController.prototype, "today", null);
__decorate([
    (0, common_1.Get)('me'),
    __param(0, (0, common_1.Req)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], PresencesController.prototype, "history", null);
__decorate([
    (0, common_1.Get)('stats'),
    __param(0, (0, common_1.Req)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], PresencesController.prototype, "stats", null);
__decorate([
    (0, common_1.Get)('rh'),
    __param(0, (0, common_1.Req)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], PresencesController.prototype, "getAllForRH", null);
__decorate([
    (0, common_1.Get)('rh/stats'),
    __param(0, (0, common_1.Req)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], PresencesController.prototype, "getStatsRH", null);
exports.PresencesController = PresencesController = __decorate([
    (0, common_1.Controller)('presences'),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard),
    __metadata("design:paramtypes", [presence_service_1.PresencesService])
], PresencesController);
//# sourceMappingURL=presence.controller.js.map