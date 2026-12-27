import crypto from 'node:crypto';
import { describe, expect, it, vitest } from 'vitest';
import { hashPassword, verifyPassword } from '../password.js';

const password = 'test';
const salt = '000102030405060708090a0b0c0d0e0f';
const digest = '816288a51f2a2960cb4228d84f74a8e50a879fe853b06b477c4510e7a7e0c3d6';
const storedHash = salt + digest;

describe(`Test fn \`${hashPassword.name}\``, () => {
  it('should prepend the salt to the expected digest', () => {
    vitest.spyOn(crypto, 'randomBytes').mockImplementationOnce(() => Buffer.from(salt, 'hex'));

    expect(hashPassword(password)).toBe(storedHash);
  });

  it('should use a fresh salt each time the same password is hashed', () => {
    const first = hashPassword(password);
    const second = hashPassword(password);

    expect(first.slice(0, salt.length)).not.toBe(second.slice(0, salt.length));
    expect(verifyPassword(password, first)).toBe(true);
    expect(verifyPassword(password, second)).toBe(true);
  });
});

describe(`Test fn \`${verifyPassword.name}\``, () => {
  it('should accept the correct password for a stored hash', () => {
    expect(verifyPassword(password, storedHash)).toBe(true);
  });

  it('should reject an incorrect password', () => {
    expect(verifyPassword('wrong', storedHash)).toBe(false);
  });

  it('should reject a modified salt', () => {
    expect(verifyPassword(password, '0'.repeat(salt.length) + digest)).toBe(false);
  });

  it('should reject a modified digest', () => {
    expect(verifyPassword(password, salt + '0'.repeat(digest.length))).toBe(false);
  });
});
