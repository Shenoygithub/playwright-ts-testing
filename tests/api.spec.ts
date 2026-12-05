import { test, expect } from '@playwright/test';

test('GET product list returns 3 items', async ({ request }) => {
  const res = await request.get('https://dummyjson.com/products?limit=3');
  expect(res.status()).toBe(200);

  const body = await res.json();
  expect(body.products).toHaveLength(3);
});

test('GET single product', async ({ request }) => {
  const res = await request.get('https://dummyjson.com/products/1');
  expect(res.status()).toBe(200);

  const body = await res.json();
  expect(body.id).toBe(1);
  expect(typeof body.title).toBe('string');
});

test('POST creates a product', async ({ request }) => {
  const res = await request.post('https://dummyjson.com/products/add', {
    data: { title: 'QA Test Product', price: 42 },
  });
  expect(res.status()).toBe(201);

  const body = await res.json();
  expect(body.title).toBe('QA Test Product');
  expect(body.price).toBe(42);
});

test('GET unknown id returns 404', async ({ request }) => {
  const res = await request.get('https://dummyjson.com/products/999999');
  expect(res.status()).toBe(404);

  const body = await res.json();
  expect(body.message).toContain('not found');
});
