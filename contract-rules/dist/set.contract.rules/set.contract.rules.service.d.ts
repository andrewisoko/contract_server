import { HttpService } from '@nestjs/axios';
export interface ContractProps {
    sender: string;
    receiver: string[];
    split_agreement: string;
    contractStatus: string;
    time_agreement: Date[];
    sender_percentage: number;
    sender_amount: number;
    receiver_percentage: number[];
    receiver_amount: number[];
    repayment_agreement: string;
    event_agreement: string;
    location_agreement: string;
}
export declare class SetContractRulesService {
    private readonly httpService;
    constructor(httpService: HttpService);
    setContractRules(dataContract: Partial<ContractProps>, token: string): Promise<any>;
}
