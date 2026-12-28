import { Module } from '@nestjs/common';
import { ReminderService } from './reminder/reminder.service.js';

@Module({
  providers: [ReminderService]
})
export class RemindersModule {}
