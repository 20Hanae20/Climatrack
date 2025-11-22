module.exports = {
  preset: "ts-jest",
  testEnvironment: "node",
  testMatch: ["**/tests/**/*.test.ts"],
  moduleNameMapper: {
    "^@/(.*)$": "<rootDir>/src/$1",
  },
  setupFiles: ["dotenv/config"],
  setupFilesAfterEnv: ["<rootDir>/jest/setup-mongo.js"],
  globalTeardown: "<rootDir>/jest/teardown-mongo.js",
  testTimeout: 10000,
  // Force exit after tests complete (due to Socket.IO open handles)
  forceExit: true,
};
