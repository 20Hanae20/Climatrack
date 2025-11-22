const { MongoMemoryServer } = require("mongodb-memory-server");
const mongoose = require("mongoose");

module.exports = async () => {
  const mongod = await MongoMemoryServer.create();
  const uri = mongod.getUri();
  process.env.MONGODB_URI = uri;

  // Keep reference for teardown
  global.__MONGOD__ = mongod;

  // Connect mongoose so code that expects a connection can run immediately
  await mongoose.connect(uri, {
    // useNewUrlParser and useUnifiedTopology are defaults in mongoose v6+
  });
};
