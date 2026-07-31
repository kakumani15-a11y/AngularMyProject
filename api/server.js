import http from 'http';

const port = 3000;

const server = http.createServer((req, res) => {
  res.setHeader('Content-Type', 'application/json');
  res.setHeader('Access-Control-Allow-Origin', '*');

  if (req.url === '/api/items') {
    res.writeHead(200);
    res.end(JSON.stringify([
      { id: 1, name: 'Laptop', category: 'Electronics' },
      { id: 2, name: 'Mouse', category: 'Accessories' },
      { id: 3, name: 'Keyboard', category: 'Accessories' }
    ]));
    return;
  }

  if (req.url === '/api/health') {
    res.writeHead(200);
    res.end(JSON.stringify({ status: 'ok' }));
    return;
  }

  res.writeHead(404);
  res.end(JSON.stringify({ error: 'Not found' }));
});

server.listen(port, () => {
  console.log(`API running at http://localhost:${port}`);
});
