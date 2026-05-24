import { ConfigService } from '@nestjs/config';
import { Strategy } from 'passport-jwt';
declare const ContractJwtStrategy_base: new (...args: [opt: import("passport-jwt").StrategyOptionsWithRequest] | [opt: import("passport-jwt").StrategyOptionsWithoutRequest]) => Strategy & {
    validate(...args: any[]): unknown;
};
export declare class ContractJwtStrategy extends ContractJwtStrategy_base {
    constructor(configService: ConfigService);
    validate(payload: Record<string, unknown>): Promise<Record<string, unknown>>;
}
export {};
