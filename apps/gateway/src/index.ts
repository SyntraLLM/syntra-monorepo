import { createServer } from 'http';
import { Server } from 'socket.io';
import LLM from '@syntra/core';
import logger from '@syntra/logger';

const httpServer = createServer();
const io = new Server(httpServer, { cors: { origin: '*' } });

io.on('connection', (socket) => {
  logger.info(`Client connected ${socket.id}`);
  socket.on('stream', async ({ prompt }: { prompt: string }) => {
    const llm = new LLM();
    for await (const token of llm.stream({ prompt })) {
      if (token.done) break;
      socket.emit('token', { token: token.token });
    }
    socket.emit('done');
  });

  socket.on('disconnect', () => logger.info(`Client disconnected ${socket.id}`));
});

if (require.main === module) {
  httpServer.listen(3001, () => logger.info('Gateway listening on 3001'));
}

export { io };
