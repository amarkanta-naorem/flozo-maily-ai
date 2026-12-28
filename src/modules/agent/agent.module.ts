import { Module } from '@nestjs/common';
import { AgentService } from './agent/agent.service.js';

@Module({
  providers: [AgentService]
})
export class AgentModule {}
