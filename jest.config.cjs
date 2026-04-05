module.exports = {
  testEnvironment: 'jsdom',
  setupFiles: ['<rootDir>/src/__tests__/setupEnv.js'],
  setupFilesAfterEnv: ['<rootDir>/src/__tests__/setup.js'],
  moduleNameMapper: {
    '\\.(css|less|scss|sass)$': 'identity-obj-proxy',
    '\\.(jpg|jpeg|png|gif|svg)$': '<rootDir>/src/__tests__/__mocks__/fileMock.js',
  },
  transform: {
    '^.+\\.[jt]sx?$': 'babel-jest',
  },
  transformIgnorePatterns: [
    '/node_modules/(?!(@mui|@babel|@emotion|@reduxjs|recharts|d3-|internmap|delaunator|robust-predicates|react-router|react-router-dom|react-redux|axios|immer|redux|redux-thunk|reselect)/)',
  ],
  testMatch: ['<rootDir>/src/__tests__/**/*.test.{js,jsx}'],
};
