import { Queue, Worker } from 'bullmq';
import { appConfig } from '@syntra/config';
import logger from '@syntra/logger';
import LLM from '@syntra/core';

const connection = appConfig.redisUrl ? { connection: appConfig.redisUrl } : undefined as any;

export const llmQueue = new Queue('llm', connection);

export class QueueManager {
  static async addGenerate(prompt: string) {
    return await llmQueue.add('llm.generate', { prompt });
  }
}

// worker
if (require.main === module) {
  const worker = new Worker('llm', async (job) => {
    logger.info(`Processing job ${job.id} ${job.name}`);
    const llm = new LLM();
    if (job.name === 'llm.generate') {
      const res = await llm.generate(job.data);
      return res;
    }
    return null;
  }, connection as any);

  worker.on('completed', (job) => logger.info(`Job ${job.id} completed`));
  worker.on('failed', (job, err) => logger.error(`Job ${job.id} failed: ${err?.message}`));
}
