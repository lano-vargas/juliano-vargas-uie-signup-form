import { createServer } from 'node:http';
import { setTimeout as delay } from 'node:timers/promises';

const PORT = 3000;
const REQUIRED_FIELDS = ['firstName', 'lastName', 'email'];
const RESPONSE_DELAY_MS = 1500;

const server = createServer(async (req, res) => {
  if (req.method === 'POST' && req.url === '/api/signup') {
    let body = '';
    req.setEncoding('utf8');
    for await (const chunk of req) {
      body += chunk;
    }
    let data;

    try {
      data = JSON.parse(body);
    } catch {
      res.writeHead(400, {
        'Content-Type': 'application/json',
      });

      return res.end(
        JSON.stringify({
          message: 'Invalid JSON payload.',
        }),
      );
    }

    const isValid = REQUIRED_FIELDS.every((field) => {
      const value = data?.[field];

      return typeof value === 'string' && value.trim().length > 0;
    });

    if (!isValid) {
      res.writeHead(400, {
        'Content-Type': 'application/json',
      });

      return res.end(
        JSON.stringify({
          message: 'All mandatory fields are required.',
        }),
      );
    }
    await delay(RESPONSE_DELAY_MS);
    res.writeHead(200, {
      'Content-Type': 'application/json',
    });

    res.end(
      JSON.stringify({
        message: 'Thank you for subscribing.',
      }),
    );

    return;
  }

  res.writeHead(404, {
    'Content-Type': 'application/json',
  });

  res.end(
    JSON.stringify({
      message: 'Endpoint not found.',
    }),
  );
});

server.listen(PORT, () => {
  console.log(`Mock API running at http://localhost:${PORT}`);
});
