import request from 'supertest';
import Server from '@src/index';
import { initializerMock } from '@test/resources/initializer.mock';

beforeAll(async () => {
  await initializerMock();
});

describe('[GET]/api/v1/users/', () => {
  it('Get All Users', async () => {
    const response = await request(Server.app).get('/api/v1/users/').set('Accept', 'application/json').expect('Content-Type', /json/).expect(200);
    const data = JSON.parse(response.text);

    expect(data).toHaveProperty('users');
    expect(data.users[0]).toHaveProperty('id');
    expect(data.users[0]).toHaveProperty('username');
  });
});
