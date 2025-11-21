const { MongoMemoryServer } = require('mongodb-memory-server');
const fs = require('fs');

(async () => {
  const mongod = await MongoMemoryServer.create();
  const uri = mongod.getUri();
  fs.writeFileSync('.mongo_uri', uri);
  console.log('mongodb-memory-server started at', uri);

  // Clean up on termination
  const stop = async () => {
    try {
      await mongod.stop();
      console.log('mongodb-memory-server stopped');
    } catch (e) {
      // ignore
    }
    process.exit(0);
  };

  process.on('SIGINT', stop);
  process.on('SIGTERM', stop);

  // Keep process alive
  await new Promise(() => {});
})();
