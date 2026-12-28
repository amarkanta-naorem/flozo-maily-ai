import { Module } from '@nestjs/common';
import { OpenaiService } from './openai/openai.service.js';

@Module({
  providers: [OpenaiService]
})
export class LlmModule {}
