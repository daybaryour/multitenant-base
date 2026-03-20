// email.queue.ts
import { createQueue } from '../config/bullmq';

export const createEmailQueue = (tenantId: string) =>
  createQueue('email', tenantId);