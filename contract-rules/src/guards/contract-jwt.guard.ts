import { Injectable } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';

@Injectable()
export class ContractJwtGuard extends AuthGuard('contract-jwt') {}
