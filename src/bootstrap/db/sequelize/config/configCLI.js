/* eslint-disable @typescript-eslint/no-var-requires */
require('dotenv').config();

module.exports = {
  development: {
    dialect: process.env.DB_MOTOR || 'postgres',
    host: process.env.DB_HOST || 'localhost',
    port: process.env.DB_PORT || 5432,
    database: process.env.DB_NAME || 'development',
    username: process.env.DB_USERNAME || 'develop',
    password: process.env.DB_PASSWORD || 'dev$123',
  },
};
