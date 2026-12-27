export function validateContact(input) {
  const name = typeof input?.name === 'string' ? input.name.trim() : '';
  const email = typeof input?.email === 'string' ? input.email.trim() : '';
  const message = typeof input?.message === 'string' ? input.message.trim() : '';
  const errors = {};

  if (!name) errors.name = 'Please enter your name.';
  if (!email) {
    errors.email = 'Please enter your email.';
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    errors.email = 'Please enter a valid email.';
  }
  if (!message) errors.message = 'Please enter a message.';

  return {
    errors,
    value: { name, email, message },
    valid: Object.keys(errors).length === 0
  };
}
