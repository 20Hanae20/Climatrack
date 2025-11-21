const mongoose = require('mongoose');

module.exports = async () => {
  // Close mongoose connection
  try {
    await mongoose.disconnect();
  } catch (e) {
    // ignore
  }

  // Stop the in-memory server
  if (global.__MONGOD__) {
    try {
      await global.__MONGOD__.stop();
    } catch (e) {
      // ignore
    }
  }
};
