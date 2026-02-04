"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.PresencesModule = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const presence_service_1 = require("./presence.service");
const presence_controller_1 = require("./presence.controller");
const presence_entity_1 = require("./presence.entity");
const user_entity_1 = require("../user/user.entity");
let PresencesModule = class PresencesModule {
};
exports.PresencesModule = PresencesModule;
exports.PresencesModule = PresencesModule = __decorate([
    (0, common_1.Module)({
        imports: [typeorm_1.TypeOrmModule.forFeature([presence_entity_1.Presences, user_entity_1.User])],
        controllers: [presence_controller_1.PresencesController],
        providers: [presence_service_1.PresencesService],
    })
], PresencesModule);
//# sourceMappingURL=presence.module.js.map