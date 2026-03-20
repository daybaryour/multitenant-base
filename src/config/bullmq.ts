//bullmQ Setup
import { Queue } from 'bullmq';
import { redisConfig } from "./redis";

export const createQueue = (name: string, tenantId: string) => {
    return new Queue(`${tenantId}:${name}`, redisConfig);
}