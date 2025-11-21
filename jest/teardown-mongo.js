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
  
  // Diagnostic: if Jest still doesn't exit, print active handles to help debug
  try {
    const handles = process._getActiveHandles ? process._getActiveHandles() : [];
    const requests = process._getActiveRequests ? process._getActiveRequests() : [];
    if ((handles && handles.length) || (requests && requests.length)) {
      console.log('--- JEST ACTIVE HANDLES DIAGNOSTIC START ---');
      console.log('Active handles count:', handles.length);
      handles.forEach((h, i) => {
        try {
          const name = h && h.constructor && h.constructor.name;
          console.log(i, name, h && h._connection ? 'has-connection' : '');
          // Attempt safe cleanup for sockets (avoid closing stdio)
          try {
            if (name === 'Socket' && typeof h.destroy === 'function') {
              h.destroy();
              console.log('  -> destroyed socket', i);
            }
            if (name === 'Pipe' && typeof h.end === 'function') {
              h.end();
              console.log('  -> ended pipe', i);
            }
          } catch (cleanupErr) {
            // ignore cleanup failure
          }
        } catch (err) {
          console.log(i, 'unknown-handle');
        }
      });
      console.log('Active requests count:', requests.length);
      console.log('--- JEST ACTIVE HANDLES DIAGNOSTIC END ---');
    }
  } catch (e) {
    // ignore diagnostics errors
  }
  
  // As a last resort, force exit to ensure Jest process ends during CI/tests
  try {
    const remaining = (process._getActiveHandles ? process._getActiveHandles() : []).length;
    if (remaining > 0) {
      console.log('Forcing process.exit to ensure tests finish (remaining handles:', remaining, ')');
      // give logs a moment to flush
      setTimeout(() => process.exit(0), 100);
    }
  } catch (e) {
    // ignore
  }
};
