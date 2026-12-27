import assert from 'node:assert/strict';
import test from 'node:test';
import { validateContact } from './contact.js';

test('accepts a complete valid contact request', () => {
  const result = validateContact({
    name: '  Rishabh ',
    email: 'rishabh@example.com',
    message: '  I have a project. '
  });

  assert.equal(result.valid, true);
  assert.deepEqual(result.value, {
    name: 'Rishabh',
    email: 'rishabh@example.com',
    message: 'I have a project.'
  });
});

test('returns field errors for missing and malformed values', () => {
  const result = validateContact({
    name: '',
    email: 'not-an-email',
    message: ' '
  });

  assert.equal(result.valid, false);
  assert.deepEqual(Object.keys(result.errors).sort(), ['email', 'message', 'name']);
});
