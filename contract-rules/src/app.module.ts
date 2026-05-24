import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { SetcontractrulesModule } from './set.contract.rules/set.contract.rules.module';

@Module({
  imports: [SetcontractrulesModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
