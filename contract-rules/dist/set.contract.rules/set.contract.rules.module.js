"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.SetcontractrulesModule = void 0;
const common_1 = require("@nestjs/common");
const axios_1 = require("@nestjs/axios");
const config_1 = require("@nestjs/config");
const passport_1 = require("@nestjs/passport");
const set_contract_rules_service_1 = require("./set.contract.rules.service");
const set_contract_rules_controller_1 = require("./set.contract.rules.controller");
const contract_jwt_strategy_1 = require("../guards/contract-jwt.strategy");
let SetcontractrulesModule = class SetcontractrulesModule {
};
exports.SetcontractrulesModule = SetcontractrulesModule;
exports.SetcontractrulesModule = SetcontractrulesModule = __decorate([
    (0, common_1.Module)({
        imports: [
            axios_1.HttpModule,
            passport_1.PassportModule,
            config_1.ConfigModule.forRoot({ isGlobal: true }),
        ],
        providers: [set_contract_rules_service_1.SetContractRulesService, contract_jwt_strategy_1.ContractJwtStrategy],
        controllers: [set_contract_rules_controller_1.SetContractRulesController]
    })
], SetcontractrulesModule);
//# sourceMappingURL=set.contract.rules.module.js.map