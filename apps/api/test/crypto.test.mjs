import test from 'node:test';
import assert from 'node:assert/strict';
import {
  generateBase32Secret,
  generateTotp,
  hashPassword,
  signJwt,
  verifyJwt,
  verifyPassword,
  verifyTotp
} from '../dist/common/crypto.util.js';

test('scrypt password hash and verification', async () => {
  const hash = await hashPassword('XForge-Secure-Pass-2026');
  assert.equal(await verifyPassword('XForge-Secure-Pass-2026', hash), true);
  assert.equal(await verifyPassword('wrong-password', hash), false);
});

test('JWT sign and verify', () => {
  const secret = 'test-secret-key-for-unit-test';
  const token = signJwt({ sub: 'usr_1', role: 'MEMBER', sid: 'sid_1' }, secret, 60);
  const decoded = verifyJwt(token, secret);
  assert.equal(decoded?.sub, 'usr_1');
  assert.equal(verifyJwt(token, 'bad-secret'), null);
});

test('TOTP secret generation and code verification', () => {
  const secret = generateBase32Secret();
  const code = generateTotp(secret);
  assert.equal(code.length, 6);
  assert.equal(verifyTotp(secret, code), true);
  assert.equal(verifyTotp(secret, '000000'), false);
});
