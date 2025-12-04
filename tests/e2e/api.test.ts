import supertest from 'supertest';
import { server } from '../../apps/api/src/index';

const request = supertest(server.server);

describe('API E2E', () => {
  it('health', async () => {
    const res = await request.get('/v1/health');
    expect(res.status).toBe(200);
    expect(res.body.status).toBe('ok');
  });
});
