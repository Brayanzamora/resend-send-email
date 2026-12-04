import { Body, Controller, Post } from '@nestjs/common';
import { BroadcastsService } from './broadcasts.service';
import { CreateBroadcastDto } from './dto/create-broadcast.dto';

@Controller('marketing')
export class BroadcastsController {
  constructor(private readonly broadcastsService: BroadcastsService) {}

  @Post('broadcasts')
  create(@Body() dto: CreateBroadcastDto) {
    return this.broadcastsService.createAndSend(dto);
  }
}
