import { Module } from '@nestjs/common';
import { EmbeddingService } from './embedding/embedding.service.js';
import { RetrievalService } from './retrieval/retrieval.service.js';
import { IngestionService } from './ingestion/ingestion.service.js';

@Module({
  providers: [EmbeddingService, RetrievalService, IngestionService]
})
export class RagModule {}
