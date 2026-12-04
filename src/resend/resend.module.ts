import { Module } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { Resend } from 'resend';
import { RESEND_CLIENT } from './resend.constants';

@Module({
  providers: [
    {
      provide: RESEND_CLIENT,
      inject: [ConfigService],
      useFactory: (config: ConfigService) => {
        return new Resend(config.getOrThrow<string>('RESEND_API_KEY'));
      },
    },
  ],
  exports: [RESEND_CLIENT],
})
export class ResendModule {}
