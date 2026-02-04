"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.UserService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const user_entity_1 = require("./user.entity");
const bcrypt = __importStar(require("bcrypt"));
let UserService = class UserService {
    userRepo;
    constructor(userRepo) {
        this.userRepo = userRepo;
    }
    findByEmail(email) {
        return this.userRepo.findOne({ where: { email } });
    }
    findById(id) {
        return this.userRepo.findOne({ where: { id } });
    }
    async updateTheme(id, darkMode) {
        const user = await this.findById(id);
        if (!user)
            throw new common_1.NotFoundException();
        user.darkMode = darkMode;
        return this.userRepo.save(user);
    }
    async changePassword(id, password) {
        const user = await this.findById(id);
        if (!user)
            throw new common_1.NotFoundException();
        user.password = await bcrypt.hash(password, 10);
        return this.userRepo.save(user);
    }
    async deleteUser(id) {
        const user = await this.findById(id);
        if (!user)
            throw new common_1.NotFoundException();
        return this.userRepo.remove(user);
    }
    async getSettings(userId) {
        if (!userId) {
            throw new common_1.BadRequestException('User ID manquant');
        }
        const user = await this.userRepo.findOne({ where: { id: userId } });
        if (!user) {
            throw new common_1.BadRequestException('User not found');
        }
        return {
            darkMode: user.darkMode,
            language: user.language,
            showPerformance: user.showPerformance,
            showLeaves: user.showLeaves,
            showDepartments: user.showDepartments,
            showEmployees: user.showEmployees,
        };
    }
    async updateSettings(userId, body) {
        if (!userId) {
            throw new common_1.BadRequestException("User ID manquant");
        }
        const user = await this.userRepo.findOne({ where: { id: userId } });
        if (!user) {
            throw new common_1.BadRequestException("User introuvable");
        }
        Object.assign(user, {
            ...(body.darkMode !== undefined && { darkMode: body.darkMode }),
            ...(body.language !== undefined && { language: body.language }),
            ...(body.showPerformance !== undefined && { showPerformance: body.showPerformance }),
            ...(body.showLeaves !== undefined && { showLeaves: body.showLeaves }),
            ...(body.showDepartments !== undefined && { showDepartments: body.showDepartments }),
            ...(body.showEmployees !== undefined && { showEmployees: body.showEmployees }),
        });
        await this.userRepo.save(user);
        return { message: "OK" };
    }
};
exports.UserService = UserService;
exports.UserService = UserService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(user_entity_1.User)),
    __metadata("design:paramtypes", [typeorm_2.Repository])
], UserService);
//# sourceMappingURL=user.service.js.map