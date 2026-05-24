import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { HttpService } from '@nestjs/axios';
import { firstValueFrom } from 'rxjs';

export interface ContractProps{

    sender: string,
    receiver: string[],
    split_agreement: string,
    contractStatus: string,
    time_agreement:Date[]
    sender_percentage: number;
    sender_amount: number;
    receiver_percentage: number[];
    receiver_amount: number[];
    repayment_agreement:string,
    event_agreement:string,
    location_agreement:string,


}

@Injectable()
export class SetContractRulesService {

    constructor(
        private readonly httpService: HttpService,
        private readonly configService: ConfigService,
    ) {}

    async setContractRules(dataContract: Partial<ContractProps>, token: string) {


        if (dataContract.contractStatus !== 'accepted') {
            console.log('contract status', dataContract.contractStatus)
            throw new Error('Contract has not been accepted');
        }
        try {

            let rulePayload: Record<string, unknown>;
            
            if (dataContract.split_agreement === 'percentage') {
                rulePayload = {
                    sender: dataContract.sender,
                    receiver: dataContract.receiver,
                    split_agreement:dataContract.split_agreement,
                    sender_percentage: dataContract.sender_percentage,
                    receiver_percentage: dataContract.receiver_percentage,
                    time_agreement: dataContract.time_agreement,
                };
            } else if (dataContract.split_agreement === 'amount') {
                rulePayload = {
                    sender: dataContract.sender,
                    receiver: dataContract.receiver,
                    split_agreement:dataContract.split_agreement,
                    sender_amount: dataContract.sender_amount,
                    receiver_amount: dataContract.receiver_amount,
                    time_agreement: dataContract.time_agreement,
                };
            } else {
                throw new Error('Invalid split_agreement value');
            }
        
            const issuerRulesUrl = this.configService.getOrThrow<string>('ISSUER_RULES_URL'); //host.docker.internal is used to ensure docker reaches machine's IP outside its environment
            const response = await firstValueFrom(
                this.httpService.post(issuerRulesUrl, rulePayload, {
                    headers: {
                        'Authorization': `Bearer ${token}`,
                    },
                }),
            );
            return response.data;
            
        } catch (error) {
            console.log('error at contract rule level', error)
         }
        };
    }
