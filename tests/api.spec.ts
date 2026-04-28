import { test, expect } from '@playwright/test';

test.describe('GET /api/users', () => {
  test('returns paginated list of users', async ({ request }) => {
    const response = await request.get('/api/users?page=2');

    expect(response.status()).toBe(200);

    const body = await response.json();
    expect(body.page).toBe(2);
    expect(body.data).toBeInstanceOf(Array);
    expect(body.data.length).toBeGreaterThan(0);

    const firstUser = body.data[0];
    expect(firstUser).toHaveProperty('id');
    expect(firstUser).toHaveProperty('email');
    expect(firstUser).toHaveProperty('first_name');
    expect(firstUser).toHaveProperty('last_name');
  });

  test('returns a single user by ID', async ({ request }) => {
    const response = await request.get('/api/users/2');

    expect(response.status()).toBe(200);

    const body = await response.json();
    expect(body.data.id).toBe(2);
    expect(body.data).toHaveProperty('email');
  });

  test('returns 404 for a non-existent user', async ({ request }) => {
    const response = await request.get('/api/users/999999');

    expect(response.status()).toBe(404);
  });
});

test.describe('POST /api/users', () => {
  test('creates a new user and returns 201 with generated ID', async ({ request }) => {
    const payload = { name: 'Jane Doe', job: 'QA Engineer' };

    const response = await request.post('/api/users', { data: payload });

    expect(response.status()).toBe(201);

    const body = await response.json();
    expect(body.name).toBe(payload.name);
    expect(body.job).toBe(payload.job);
    expect(body).toHaveProperty('id');
    expect(body).toHaveProperty('createdAt');
  });
});

test.describe('PUT /api/users', () => {
  test('updates a user and returns 200 with updatedAt timestamp', async ({ request }) => {
    const payload = { name: 'Jane Doe', job: 'Senior QA Engineer' };

    const response = await request.put('/api/users/2', { data: payload });

    expect(response.status()).toBe(200);

    const body = await response.json();
    expect(body.name).toBe(payload.name);
    expect(body.job).toBe(payload.job);
    expect(body).toHaveProperty('updatedAt');
  });
});

test.describe('DELETE /api/users', () => {
  test('deletes a user and returns 204 with no body', async ({ request }) => {
    const response = await request.delete('/api/users/2');

    expect(response.status()).toBe(204);

    const text = await response.text();
    expect(text).toBe('');
  });
});
