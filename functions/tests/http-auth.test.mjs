import assert from 'node:assert/strict';
import http from 'node:http';
import { once } from 'node:events';
import { test } from 'node:test';
import { getApps, deleteApp } from 'firebase-admin/app';
import { validateGooglePlaySubscription } from '../index.mjs';

test('validação HTTP recusa token inválido na primeira chamada sem acessar compras', async t => {
  const previousProject = process.env.GCLOUD_PROJECT;
  process.env.GCLOUD_PROJECT = 'rumofi-unit-test';
  t.mock.method(console, 'error', () => {});
  assert.equal(getApps().length, 0, 'importar a função não inicia o Admin SDK');
  const server = http.createServer((req, res) => {
    req.get = name => req.headers[name.toLowerCase()];
    res.status = code => { res.statusCode = code; return res; };
    res.json = body => { res.setHeader('content-type', 'application/json'); res.end(JSON.stringify(body)); return res; };
    validateGooglePlaySubscription(req, res);
  });
  t.after(async () => {
    server.closeAllConnections();
    await new Promise(resolve => server.close(resolve));
    await Promise.all(getApps().map(deleteApp));
    if (previousProject === undefined) delete process.env.GCLOUD_PROJECT;
    else process.env.GCLOUD_PROJECT = previousProject;
  });
  server.listen(0, '127.0.0.1');
  await once(server, 'listening');
  const url = `http://127.0.0.1:${server.address().port}`;
  assert.equal((await fetch(url)).status, 405);
  assert.equal((await fetch(url, { method:'POST' })).status, 401);
  const result = await fetch(url, { method:'POST', headers:{ authorization:'Bearer invalid-token' } });
  assert.equal(result.status, 401, 'token inválido não pode virar erro de inicialização 500');
  assert.deepEqual(await result.json(), { active:false, message:'Autenticação RumoFi inválida. Entre novamente.' });
  assert.equal(getApps().length, 1);
  assert.ok(!JSON.stringify(console.error.mock.calls).includes('invalid-token'), 'logs não expõem tokens');
});
