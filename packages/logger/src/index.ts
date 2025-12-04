import pino from 'pino';

const isDev = process.env.NODE_ENV !== 'production';

const transport = isDev
  ? { target: 'pino-pretty', options: { colorize: true } }
  : undefined;

export const logger = pino(
  transport
    ? { transport }
    : { level: process.env.LOG_LEVEL || 'info' }
);

export default logger;
