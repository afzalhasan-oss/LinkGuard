const request = require('supertest');
const app = require('../../src/api/server');

describe('Link Analysis API', () => {
  it('should analyze a safe URL', async () => {
    const response = await request(app)
      .post('/api/analyze-link')
      .send({ url: 'https://example.com' })
      .expect(200);

    expect(response.body).toHaveProperty('verdict');
    expect(response.body).toHaveProperty('domainInfo');
    expect(response.body.verdict.classification).toBeDefined();
    expect(Array.isArray(response.body.verdict.explanationBullets)).toBe(true);
  });

  it('should return error for invalid URL', async () => {
    const response = await request(app)
      .post('/api/analyze-link')
      .send({ url: 'not-a-url' })
      .expect(500);

    expect(response.body).toHaveProperty('error');
  });

  it('should return error for missing URL', async () => {
    const response = await request(app)
      .post('/api/analyze-link')
      .send({})
      .expect(400);

    expect(response.body).toHaveProperty('error');
  });
});