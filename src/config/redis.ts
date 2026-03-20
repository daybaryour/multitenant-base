//Redis Setup
import IORedis from 'ioredis';
import { env } from "./env";

export const redis = new IORedis(env.redisUrl);

export const  redisConfig = {
  connection: {
    host: '127.0.0.1',
    port: 6379
  }
};

redis.on('connect', () => {
    console.log('Connected to Redis');
});

redis.on('error', (err) => {
    console.error('Redis error:', err);
});