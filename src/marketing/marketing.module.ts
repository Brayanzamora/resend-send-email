import { Module } from '@nestjs/common';
import { ResendModule } from '../resend/resend.module';
import { BroadcastsController } from './broadcasts.controller';
import { BroadcastsService } from './broadcasts.service';

@Module({
  imports: [ResendModule],
  controllers: [BroadcastsController],
  providers: [BroadcastsService],
})
export class MarketingModule {}
