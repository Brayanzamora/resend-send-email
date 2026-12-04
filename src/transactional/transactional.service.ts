import { Inject, Injectable, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { Resend } from 'resend';
import { RESEND_CLIENT } from '../resend/resend.constants';
import { throwResendError } from '../resend/resend-error';
import { SendTransactionalDto } from './dto/send-transactional.dto';

@Injectable()
export class TransactionalService {
  private readonly logger = new Logger(TransactionalService.name);

  constructor(
    @Inject(RESEND_CLIENT) private readonly resend: Resend,
    private readonly config: ConfigService,
  ) {}

  async send(dto: SendTransactionalDto): Promise<{ id: string }> {
    const from = this.config.getOrThrow<string>('EMAIL_FROM');
    const { data, error } = await this.resend.emails.send({
      from,
      to: [dto.to],
      subject: dto.subject,
      html: buildHtml(dto.message),
      text: dto.message,
    });

    if (error) {
      throwResendError(this.logger, 'Transactional email', error);
    }

    return { id: data.id };
  }
}

function buildHtml(message: string): string {
  const escaped = escapeHtml(message).replaceAll('\n', '<br>');
  return `<!DOCTYPE html><html><body><p>${escaped}</p></body></html>`;
}

function escapeHtml(value: string): string {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}
