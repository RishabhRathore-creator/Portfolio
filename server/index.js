import path from 'node:path';
import { fileURLToPath } from 'node:url';
import express from 'express';
import { validateContact } from './contact.js';

const app = express();
const port = Number(process.env.PORT) || 3001;
const directory = path.dirname(fileURLToPath(import.meta.url));
const distDirectory = path.resolve(directory, '../dist');

app.disable('x-powered-by');
app.use(express.json({ limit: '16kb' }));

app.post('/api/contact', (request, response) => {
  const result = validateContact(request.body);

  if (!result.valid) {
    response.status(400).json({
      message: 'Please correct the highlighted fields.',
      errors: result.errors
    });
    return;
  }

  response.status(503).json({
    message: 'The contact delivery service is not configured. Please use the email link.'
  });
});

app.use(express.static(distDirectory));
app.get('/{*splat}', (_request, response) => {
  response.sendFile(path.join(distDirectory, 'index.html'));
});

app.use((error, _request, response, _next) => {
  if (error instanceof SyntaxError && 'body' in error) {
    response.status(400).json({ message: 'Request body must be valid JSON.' });
    return;
  }

  response.status(500).json({ message: 'Unexpected server error.' });
});

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  app.listen(port, () => {
    console.log(`Portfolio server running on http://localhost:${port}`);
  });
}

export { app };
