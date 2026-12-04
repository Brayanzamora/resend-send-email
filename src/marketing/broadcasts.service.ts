import { Inject, Injectable, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { Resend } from 'resend';
import { RESEND_CLIENT } from '../resend/resend.constants';
import { throwResendError } from '../resend/resend-error';
import { CreateBroadcastDto } from './dto/create-broadcast.dto';

const UNSUBSCRIBE_URL = '{{{RESEND_UNSUBSCRIBE_URL}}}';

@Injectable()
export class BroadcastsService {
  private readonly logger = new Logger(BroadcastsService.name);

  constructor(
    @Inject(RESEND_CLIENT) private readonly resend: Resend,
    private readonly config: ConfigService,
  ) {}

  async createAndSend(dto: CreateBroadcastDto): Promise<{ id: string }> {
    const { data, error } = await this.resend.broadcasts.create({
      segmentId:
        dto.segmentId ?? this.config.getOrThrow<string>('RESEND_SEGMENT_ID'),
      from: this.config.getOrThrow<string>('EMAIL_FROM'),
      subject: dto.subject,
      html: ensureUnsubscribeLink(dto.html),
      send: true,
    });

    if (error) {
      throwResendError(this.logger, 'Marketing broadcast', error);
    }

    return { id: data.id };
  }
}

function ensureUnsubscribeLink(html: string): string {
  if (html.includes(UNSUBSCRIBE_URL)) {
    return html;
  }

  return `${html}<p><a href="${UNSUBSCRIBE_URL}">Unsubscribe</a></p>`;
}
