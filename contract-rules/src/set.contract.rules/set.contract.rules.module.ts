import { Module } from '@nestjs/common';
import { HttpModule } from '@nestjs/axios';
import { ConfigModule } from '@nestjs/config';
import { PassportModule } from '@nestjs/passport';
import { SetContractRulesService } from './set.contract.rules.service';
import { SetContractRulesController } from './set.contract.rules.controller';
import { ContractJwtStrategy } from '../guards/contract-jwt.strategy';

@Module({
  imports: [
    HttpModule,
    PassportModule,
    ConfigModule.forRoot({ isGlobal: true }),
  ],
  providers: [SetContractRulesService, ContractJwtStrategy],
  controllers: [SetContractRulesController]
})
export class SetcontractrulesModule {}
