import { Body, Controller, Post } from '@nestjs/common';
import { SendTransactionalDto } from './dto/send-transactional.dto';
import { TransactionalService } from './transactional.service';

@Controller('transactional')
export class TransactionalController {
  constructor(private readonly transactionalService: TransactionalService) {}

  @Post('send')
  send(@Body() dto: SendTransactionalDto) {
    return this.transactionalService.send(dto);
  }
}
