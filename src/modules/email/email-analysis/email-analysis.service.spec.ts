import { Test, TestingModule } from '@nestjs/testing';
import { EmailAnalysisService } from './email-analysis.service.js';

describe('EmailAnalysisService', () => {
  let service: EmailAnalysisService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [EmailAnalysisService],
    }).compile();

    service = module.get<EmailAnalysisService>(EmailAnalysisService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
