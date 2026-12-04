import { Module } from '@nestjs/common';
import { ResendModule } from '../resend/resend.module';
import { TransactionalController } from './transactional.controller';
import { TransactionalService } from './transactional.service';

@Module({
  imports: [ResendModule],
  controllers: [TransactionalController],
  providers: [TransactionalService],
})
export class TransactionalModule {}
