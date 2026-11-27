import { app } from './app.js';
import { connectDatabase } from './config/database.js';
import { env } from './config/env.js';

const server = await (async () => {
  await connectDatabase();
  return app.listen(env.PORT, '0.0.0.0', () => {
    console.info(`KANORA API listening on port ${env.PORT}`);
  });
})();

async function shutdown(signal: string) {
  console.info(`Received ${signal}; closing KANORA API.`);
  server.close(async () => {
    const mongoose = await import('mongoose');
    await mongoose.default.disconnect();
    process.exit(0);
  });
}

process.on('SIGINT', () => void shutdown('SIGINT'));
process.on('SIGTERM', () => void shutdown('SIGTERM'));
