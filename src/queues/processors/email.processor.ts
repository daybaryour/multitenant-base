import { Worker } from 'bullmq';
import { redisConfig } from '../../config/redis';

export const startEmailProcessor = (tenantId: string) => {
  return new Worker(
    `${tenantId}:email`,
    async job => {
      console.log('Processing job:', job.data);
    },
    redisConfig
  );
};