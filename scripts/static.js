import httpServer from 'http-server';

const ports = [28791, 28792, 28793, 28794];

const servers = ports.map((port) => {
  const server = httpServer.createServer({
    cache: -1,
    cors: true,
  });

  server.listen(port, '0.0.0.0', () => {
    console.log(`Static server listening on http://0.0.0.0:${port}`);
  });

  server.on('error', (err) => {
    console.error(`Failed to start server on port ${port}:`, err.message);
  });

  return server;
});

console.log(`Starting static servers on ports: ${ports.join(', ')}`);

const cleanup = () => {
  console.log('\nShutting down all servers...');
  servers.forEach((s) => s.close());
};

process.on('SIGINT', cleanup);
process.on('SIGTERM', cleanup);
