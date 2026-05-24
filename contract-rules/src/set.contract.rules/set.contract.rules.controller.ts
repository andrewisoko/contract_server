import { Controller, Post, Body, UseGuards, Req } from '@nestjs/common';
import type { Request } from 'express';
import { ContractJwtGuard } from '../guards/contract-jwt.guard';
import { SetContractRulesService } from './set.contract.rules.service';
import type { ContractProps } from './set.contract.rules.service';

@Controller('set-contract')
export class SetContractRulesController {

    constructor(private readonly setContractRulesService:SetContractRulesService ) {}

    @UseGuards(ContractJwtGuard)
    @Post('transactions')
    setContractRules(@Body() dataContract: ContractProps, @Req() req: Request) {
        const authHeader = req.headers['authorization'] ?? '';
        const token = authHeader.startsWith('Bearer ') ? authHeader.slice(7) : authHeader;
        return this.setContractRulesService.setContractRules(dataContract, token);
    }
}
