import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createApp } from './app.js';

test('roles are enforced', async () => {
  const server = createApp('test-secret').listen(0);
  const url = `http://127.0.0.1:${server.address().port}`;
  const call = (method, path, body, token) => fetch(url + path, {
    method,
    headers: { 'Content-Type': 'application/json', ...(token && { Authorization: `Bearer ${token}` }) },
    body: body && JSON.stringify(body),
  });
  const login = async (email, password) => (await (await call('POST', '/login', { email, password })).json()).token;
  try {
    const tester = await login('tester@example.com', 'tester123');
    const manager = await login('manager@example.com', 'manager123');
    assert.equal((await call('GET', '/tickets')).status, 401);
    assert.equal((await call('POST', '/tickets', { title: 'Crash' }, tester)).status, 201);
    assert.equal((await call('PATCH', '/tickets/1/close', null, tester)).status, 403);
    assert.equal((await call('PATCH', '/tickets/1/close', null, manager)).status, 200);
  } finally {
    server.close();
  }
});
