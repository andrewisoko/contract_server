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
exports.SetContractRulesController = void 0;
const common_1 = require("@nestjs/common");
const contract_jwt_guard_1 = require("../guards/contract-jwt.guard");
const set_contract_rules_service_1 = require("./set.contract.rules.service");
let SetContractRulesController = class SetContractRulesController {
    setContractRulesService;
    constructor(setContractRulesService) {
        this.setContractRulesService = setContractRulesService;
    }
    setContractRules(dataContract, req) {
        const authHeader = req.headers['authorization'] ?? '';
        const token = authHeader.startsWith('Bearer ') ? authHeader.slice(7) : authHeader;
        return this.setContractRulesService.setContractRules(dataContract, token);
    }
};
exports.SetContractRulesController = SetContractRulesController;
__decorate([
    (0, common_1.UseGuards)(contract_jwt_guard_1.ContractJwtGuard),
    (0, common_1.Post)('transactions'),
    __param(0, (0, common_1.Body)()),
    __param(1, (0, common_1.Req)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object]),
    __metadata("design:returntype", void 0)
], SetContractRulesController.prototype, "setContractRules", null);
exports.SetContractRulesController = SetContractRulesController = __decorate([
    (0, common_1.Controller)('set-contract'),
    __metadata("design:paramtypes", [set_contract_rules_service_1.SetContractRulesService])
], SetContractRulesController);
//# sourceMappingURL=set.contract.rules.controller.js.map