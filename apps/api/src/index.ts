import Fastify from 'fastify';
import cors from '@fastify/cors';
import { appConfig } from '@syntra/config';
import logger from '@syntra/logger';
import LLM from '@syntra/core';
import { GenerateRequest } from '@syntra/shared';

const server = Fastify({ logger });
server.register(cors, { origin: true });

// simple API key auth
server.addHook('preHandler', async (req, reply) => {
  if (appConfig.apiKey) {
    const auth = req.headers.authorization;
    if (!auth || !auth.startsWith('Bearer ') || auth.slice(7) !== appConfig.apiKey) {
      reply.code(401).send({ error: 'Unauthorized' });
    }
  }
});

server.post('/v1/generate', async (req, reply) => {
  const body = req.body as GenerateRequest;
  const llm = new LLM();
  const res = await llm.generate(body);
  return res;
});

server.post('/v1/stream', async (req, reply) => {
  const body = req.body as GenerateRequest;
  reply.header('Content-Type', 'text/event-stream');
  reply.header('Cache-Control', 'no-cache');
  reply.header('Connection', 'keep-alive');
  const llm = new LLM();
  for await (const token of llm.stream(body)) {
    if (token.done) break;
    reply.raw.write(`data: ${JSON.stringify({ token: token.token })}\n\n`);
  }
  reply.raw.write('data: [DONE]\n\n');
  reply.raw.end();
  return reply;
});

server.post('/v1/chat/completions', async (req, reply) => {
  const { messages } = req.body as any;
  const prompt = messages.map((m: any) => `${m.role}: ${m.content}`).join('\n');
  const llm = new LLM();
  const res = await llm.generate({ prompt });
  return { choices: [{ message: { role: 'assistant', content: res.text } }] };
});

server.get('/v1/health', async () => ({ status: 'ok' }));

if (require.main === module) {
  server.listen({ port: 3000, host: '0.0.0.0' }).then(() => {
    console.log('API listening on 3000');
  });
}

export { server };
