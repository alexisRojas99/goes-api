import type { JestConfigWithTsJest } from 'ts-jest';

const jestConfig: JestConfigWithTsJest = {
  preset: 'ts-jest',
  testPathIgnorePatterns: ['<rootDir>/build/', '<rootDir>/node_modules/'],
  moduleFileExtensions: ['ts', 'js'],
  testTimeout: 20000,
  moduleNameMapper: {
    '^@src/(.*)$': '<rootDir>/src/$1',
    '^@bootstrap/(.*)$': '<rootDir>/src/bootstrap/$1',
    '^@constants/(.*)$': '<rootDir>/src/constants/$1',
    '^@docs/(.*)$': '<rootDir>/src/docs/$1',
    '^@helpers/(.*)$': '<rootDir>/src/helpers/$1',
    '^@middlewares/(.*)$': '<rootDir>/src/middlewares/$1',
    '^@modules/(.*)$': '<rootDir>/src/modules/$1',
    '^@routes/(.*)$': '<rootDir>/src/routes/$1',
    '^@services/(.*)$': '<rootDir>/src/services/$1',
    '^@test/(.*)$': '<rootDir>/test/$1',
  },
};

export default jestConfig;
