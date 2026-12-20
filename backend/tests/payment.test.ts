import request from 'supertest';
import app from '../src/app';
import { clearPayments, resetPayments } from '../src/data/payments';

describe('PayTrack Backend API', () => {
  beforeEach(() => {
    resetPayments();
  });

  describe('GET /health', () => {
    it('returns 200 with healthy status', async () => {
      const res = await request(app).get('/health');
      expect(res.status).toBe(200);
      expect(res.body.success).toBe(true);
    });
  });

  describe('GET /payments', () => {
    it('returns 200 with seeded payment records sorted newest first', async () => {
      const res = await request(app).get('/payments');

      expect(res.status).toBe(200);
      expect(res.body.success).toBe(true);
      expect(Array.isArray(res.body.data)).toBe(true);
      expect(res.body.data.length).toBeGreaterThanOrEqual(5);

      const dates = res.body.data.map((p: { date: string }) => new Date(p.date).getTime());
      for (let i = 1; i < dates.length; i += 1) {
        expect(dates[i - 1]).toBeGreaterThanOrEqual(dates[i]);
      }
    });

    it('returns an empty array when there are no records', async () => {
      clearPayments();
      const res = await request(app).get('/payments');

      expect(res.status).toBe(200);
      expect(res.body).toEqual({
        success: true,
        data: [],
      });
    });
  });

  describe('POST /payments', () => {
    it('creates a new payment record and returns 201', async () => {
      const payload = {
        recipient: '  Kiran Rao  ',
        amount: 450.75,
        description: '  Lunch with team  ',
      };

      const res = await request(app).post('/payments').send(payload);

      expect(res.status).toBe(201);
      expect(res.body.success).toBe(true);
      expect(res.body.message).toBe('Payment record created successfully');
      expect(res.body.data.recipient).toBe('Kiran Rao');
      expect(res.body.data.amount).toBe(450.75);
      expect(res.body.data.description).toBe('Lunch with team');
      expect(typeof res.body.data.id).toBe('string');
      expect(res.body.data.id.length).toBeGreaterThan(0);
      expect(new Date(res.body.data.date).toISOString()).toBe(res.body.data.date);

      // Verify the newly created record is returned first in GET /payments
      const listRes = await request(app).get('/payments');
      expect(listRes.status).toBe(200);
      expect(listRes.body.data[0].id).toBe(res.body.data.id);
      expect(listRes.body.data[0].recipient).toBe('Kiran Rao');
    });

    it('ignores client-supplied id and date', async () => {
      const res = await request(app).post('/payments').send({
        id: 'spoofed-id',
        date: '1999-01-01T00:00:00.000Z',
        recipient: 'Neha Singh',
        amount: 250,
        description: 'Books',
      });

      expect(res.status).toBe(201);
      expect(res.body.data.id).not.toBe('spoofed-id');
      expect(res.body.data.date).not.toBe('1999-01-01T00:00:00.000Z');
    });

    it('rejects missing recipient', async () => {
      const res = await request(app).post('/payments').send({
        amount: 100,
        description: 'Snack',
      });

      expect(res.status).toBe(400);
      expect(res.body.success).toBe(false);
      expect(res.body.errors.recipient).toBeDefined();
    });

    it('rejects empty and whitespace-only recipient', async () => {
      const res = await request(app).post('/payments').send({
        recipient: '   ',
        amount: 100,
        description: 'Snack',
      });

      expect(res.status).toBe(400);
      expect(res.body.success).toBe(false);
      expect(res.body.errors.recipient).toBeDefined();
    });

    it('rejects zero amount', async () => {
      const res = await request(app).post('/payments').send({
        recipient: 'Aman',
        amount: 0,
        description: 'Free sample',
      });

      expect(res.status).toBe(400);
      expect(res.body.success).toBe(false);
      expect(res.body.errors.amount).toBe('Amount must be a positive number');
    });

    it('rejects negative amount', async () => {
      const res = await request(app).post('/payments').send({
        recipient: 'Aman',
        amount: -50,
        description: 'Refund attempt',
      });

      expect(res.status).toBe(400);
      expect(res.body.success).toBe(false);
      expect(res.body.errors.amount).toBe('Amount must be a positive number');
    });

    it('rejects non-numeric amount', async () => {
      const res = await request(app).post('/payments').send({
        recipient: 'Aman',
        amount: 'abc',
        description: 'Invalid amount',
      });

      expect(res.status).toBe(400);
      expect(res.body.success).toBe(false);
      expect(res.body.errors.amount).toBeDefined();
    });

    it('rejects missing amount', async () => {
      const res = await request(app).post('/payments').send({
        recipient: 'Aman',
        description: 'No amount',
      });

      expect(res.status).toBe(400);
      expect(res.body.success).toBe(false);
      expect(res.body.errors.amount).toBeDefined();
    });

    it('rejects missing or whitespace-only description', async () => {
      const missingRes = await request(app).post('/payments').send({
        recipient: 'Aman',
        amount: 200,
      });
      expect(missingRes.status).toBe(400);
      expect(missingRes.body.errors.description).toBeDefined();

      const emptyRes = await request(app).post('/payments').send({
        recipient: 'Aman',
        amount: 200,
        description: '    ',
      });
      expect(emptyRes.status).toBe(400);
      expect(emptyRes.body.errors.description).toBeDefined();
    });

    it('rejects description exceeding 200 characters', async () => {
      const res = await request(app).post('/payments').send({
        recipient: 'Aman',
        amount: 200,
        description: 'a'.repeat(201),
      });

      expect(res.status).toBe(400);
      expect(res.body.success).toBe(false);
      expect(res.body.errors.description).toBeDefined();
    });

    it('rejects malformed JSON payload with 400', async () => {
      const res = await request(app)
        .post('/payments')
        .set('Content-Type', 'application/json')
        .send('{invalid json');

      expect(res.status).toBe(400);
      expect(res.body.success).toBe(false);
      expect(res.body.message).toBe('Invalid JSON payload');
    });

    it('rejects JSON array payload with 400', async () => {
      const res = await request(app).post('/payments').send([]);

      expect(res.status).toBe(400);
      expect(res.body.success).toBe(false);
      expect(res.body.errors.body).toBeDefined();
    });
  });

  describe('Unknown routes', () => {
    it('returns 404 JSON response for unknown endpoints', async () => {
      const res = await request(app).get('/unknown-route');

      expect(res.status).toBe(404);
      expect(res.body.success).toBe(false);
      expect(res.body.message).toContain('/unknown-route');
    });
  });
});
