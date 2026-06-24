import httpServer from 'http-server';

const ports = [28791, 28792, 28793, 28794];

const servers = ports.map((port) => {
  const instance = httpServer.createServer({
    cache: -1,
    cors: true,
  });

  instance.server.on('error', (err) => {
    console.error(`Failed to start server on port ${port}:`, err.message);
  });

  instance.listen(port, '0.0.0.0', () => {
    console.log(`Static server listening on http://localhost:${port}`);
  });

  return instance;
});

console.log(`Starting static servers on ports: ${ports.join(', ')}`);

let cleaning = false;

const cleanup = () => {
  if (cleaning) return;
  cleaning = true;

  console.log('\nShutting down all servers...');
  servers.forEach((s) => s.close());
  // Force exit in case keep-alive connections prevent the process from closing
  setImmediate(() => process.exit(0));
};

process.on('SIGINT', cleanup);
process.on('SIGTERM', cleanup);
