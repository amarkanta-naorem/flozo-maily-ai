import { Module } from '@nestjs/common';
import { createObserveModule } from '@nestjs/observe';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { AgentModule } from './modules/agent/agent.module.js';
import { LlmModule } from './modules/llm/llm.module.js';
import { RagModule } from './modules/rag/rag.module.js';
import { EmailModule } from './modules/email/email.module.js';
import { IntegrationsModule } from './modules/integrations/integrations.module.js';
import { RemindersModule } from './modules/reminders/reminders.module.js';
import { BriefingModule } from './modules/briefing/briefing.module.js';
import { QueuesModule } from './modules/queues/queues.module.js';
import { MemoryModule } from './modules/memory/memory.module.js';

export const { ObserveModule, ObserveInstrument } = createObserveModule();

@Module({
  imports: [
    // Distributed tracing, auto-correlated logs, request/job metrics, error
    // telemetry, alarms, and more — out of the box. Sign up at https://observe.nestjs.com,
    // then run `npx @nestjs/observe link` to write your key pair into .env.
    ObserveModule.forRoot({
      appKey: process.env.OBSERVE_APP_KEY ?? 'YOUR_APP_KEY',
      appSecret: process.env.OBSERVE_APP_SECRET ?? 'YOUR_APP_SECRET',
      serviceId: 'flozo-maily-ai',
    }),
    AgentModule,
    LlmModule,
    RagModule,
    EmailModule,
    IntegrationsModule,
    RemindersModule,
    BriefingModule,
    QueuesModule,
    MemoryModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
