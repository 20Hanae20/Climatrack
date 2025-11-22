const mongoose = require("mongoose");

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

  // Close any Socket.IO servers
  if (global.__SOCKET_IO_SERVER__) {
    try {
      global.__SOCKET_IO_SERVER__.close();
      delete global.__SOCKET_IO_SERVER__;
    } catch (e) {
      // ignore
    }
  }

  // Close any HTTP servers
  if (global.__HTTP_SERVER__) {
    try {
      await new Promise((resolve) => {
        global.__HTTP_SERVER__.close(resolve);
      });
      delete global.__HTTP_SERVER__;
    } catch (e) {
      // ignore
    }
  }
};
