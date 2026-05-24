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
exports.SetContractRulesService = void 0;
const common_1 = require("@nestjs/common");
const axios_1 = require("@nestjs/axios");
const rxjs_1 = require("rxjs");
const ISSUER_RULES_GRAPHQL_URL = 'http://localhost:3002/api.gateway/issuer-rules/graphql';
let SetContractRulesService = class SetContractRulesService {
    httpService;
    constructor(httpService) {
        this.httpService = httpService;
    }
    async setContractRules(dataContract, token) {
        if (dataContract.contractStatus !== 'accepted') {
            throw new Error('Contract has not been accepted');
        }
        let rulePayload;
        if (dataContract.split_agreement === 'percentage') {
            rulePayload = {
                sender: dataContract.sender,
                receiver: dataContract.receiver,
                sender_percentage: dataContract.sender_percentage,
                receiver_percentage: dataContract.receiver_percentage,
                time_agreement: dataContract.time_agreement,
            };
        }
        else if (dataContract.split_agreement === 'amount') {
            rulePayload = {
                sender: dataContract.sender,
                receiver: dataContract.receiver,
                sender_amount: dataContract.sender_amount,
                receiver_amount: dataContract.receiver_amount,
                time_agreement: dataContract.time_agreement,
            };
        }
        else {
            throw new Error('Invalid split_agreement value');
        }
        const graphqlPayload = {
            query: `
                mutation SetIssuerRules($input: IssuerRulesInput!) {
                    setIssuerRules(input: $input) {
                        sender
                        receiver
                        time_agreement
                    }
                }
            `,
            variables: {
                input: rulePayload,
            },
        };
        const response = await (0, rxjs_1.firstValueFrom)(this.httpService.post(ISSUER_RULES_GRAPHQL_URL, graphqlPayload, {
            headers: {
                'Authorization': `Bearer ${token}`,
            },
        }));
        return response.data;
    }
};
exports.SetContractRulesService = SetContractRulesService;
exports.SetContractRulesService = SetContractRulesService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [axios_1.HttpService])
], SetContractRulesService);
//# sourceMappingURL=set.contract.rules.service.js.map