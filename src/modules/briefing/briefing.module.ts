import { Module } from '@nestjs/common';
import { DailyBriefingService } from './daily-briefing/daily-briefing.service.js';

@Module({
  providers: [DailyBriefingService]
})
export class BriefingModule {}
