import type { Request } from 'express';
import { SetContractRulesService } from './set.contract.rules.service';
import type { ContractProps } from './set.contract.rules.service';
export declare class SetContractRulesController {
    private readonly setContractRulesService;
    constructor(setContractRulesService: SetContractRulesService);
    setContractRules(dataContract: ContractProps, req: Request): Promise<any>;
}
