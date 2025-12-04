import { z } from 'zod';
import { config } from 'dotenv';

config();

const configSchema = z.object({
  HF_TOKEN: z.string(),
  MODEL_NAME: z.string().default('Syntra'),
  HF_MODEL_ID: z.string().default('deepseek-ai/deepseek-r1'),
  REDIS_URL: z.string().optional(),
  API_KEY: z.string().optional(),
  RATE_LIMIT_REQUESTS: z.coerce.number().default(10),
  RATE_LIMIT_WINDOW_MS: z.coerce.number().default(60000),
  LOCAL_MODEL_PATH: z.string().optional(),
});

const env = configSchema.parse(process.env);

export const appConfig = {
  hfToken: env.HF_TOKEN,
  model: {
    name: env.MODEL_NAME,
    hfModelId: env.HF_MODEL_ID,
    localPath: env.LOCAL_MODEL_PATH,
  },
  redisUrl: env.REDIS_URL,
  apiKey: env.API_KEY,
  rateLimit: {
    requests: env.RATE_LIMIT_REQUESTS,
    windowMs: env.RATE_LIMIT_WINDOW_MS,
  },
};

export type AppConfig = typeof appConfig;