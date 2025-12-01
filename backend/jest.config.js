module.exports = {
  setupFiles: ['dotenv/config'],
  testEnvironment: 'node',
  coveragePathIgnorePatterns: ['/node_modules/'],
  testMatch: ['**/__tests__/**/*.test.js'],
  collectCoverageFrom: ['src/**/*.js', '!src/config/database.js'],
  testTimeout: 30000
};