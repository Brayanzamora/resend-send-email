import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { validateEnv } from './config/env.validation';
import { MarketingModule } from './marketing/marketing.module';
import { TransactionalModule } from './transactional/transactional.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      validate: validateEnv,
    }),
    TransactionalModule,
    MarketingModule,
  ],
})
export class AppModule {}
