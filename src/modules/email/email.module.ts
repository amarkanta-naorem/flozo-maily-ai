import { Module } from '@nestjs/common';
import { EmailAnalysisService } from './email-analysis/email-analysis.service.js';
import { EmailSyncService } from './email-sync/email-sync.service.js';

@Module({
  providers: [EmailAnalysisService, EmailSyncService]
})
export class EmailModule {}
