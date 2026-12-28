import { Test, TestingModule } from '@nestjs/testing';
import { DailyBriefingService } from './daily-briefing.service.js';

describe('DailyBriefingService', () => {
  let service: DailyBriefingService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [DailyBriefingService],
    }).compile();

    service = module.get<DailyBriefingService>(DailyBriefingService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
