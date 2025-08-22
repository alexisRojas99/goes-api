/* eslint-disable @typescript-eslint/no-var-requires */
const path = require('path');
const Joi = require('joi');
const dotenv = require('dotenv');

const validatorENV = Joi.string().allow('development', 'test', 'production').default('development');

const schemaAppENV = Joi.object({
  APP_ENV: validatorENV,
  DB_HOST: Joi.string().default('localhost'),
  DB_PORT: Joi.number().default(5432),
  DB_MOTOR: Joi.string().default('postgres'),
  DB_NAME: Joi.string(),
  DB_USERNAME: Joi.string(),
  DB_PASSWORD: Joi.string(),
  DB_LOGGER: Joi.boolean().default(false),
  DB_MONGOOSE_HOST: Joi.string().default('localhost'),
  DB_MONGOOSE_PORT: Joi.number().default(27017),
  DB_MONGOOSE_NAME: Joi.string(),
  DB_MONGOOSE_USERNAME: Joi.string(),
  DB_MONGOOSE_PASSWORD: Joi.string(),
  DB_MONGOOSE_DRIVER: Joi.string().default('mongodb'),
  DB_MONGOOSE_AUTH: Joi.string().default('admin'),
  DB_MONGOOSE_EXTRA_PARAMS: Joi.string(),
  DB_MONGOOSE_LOGGER: Joi.boolean().default(false),
  EMAIL_SEED: Joi.string().email(),
});

const { value } = schemaAppENV.validate(process.env);

let envConfig = { parsed: process.env };

// Only load from .env file if not in production
if (value.APP_ENV !== 'production') {
  let envFilePath = path.resolve(__dirname, '../../../../..', `.env.${value.APP_ENV}`);

  if (value.APP_ENV === 'production' && value.BUILD_TYPE === 'WP') {
    envFilePath = path.resolve(__dirname, '..', `.env.${value.APP_ENV}`);
  }

  const loadedConfig = dotenv.config({ path: envFilePath });

  if (loadedConfig.error) {
    throw new Error(`Environment validation error: ${loadedConfig.error}`);
  }

  envConfig = loadedConfig;
}

const getENV = envConfig.parsed;

module.exports = {
  APP_ENV: getENV.APP_ENV,
  DB_HOST: getENV.DB_HOST,
  DB_PORT: getENV.DB_PORT,
  DB_MOTOR: getENV.DB_MOTOR,
  DB_NAME: getENV.DB_NAME,
  DB_USERNAME: getENV.DB_USERNAME,
  DB_PASSWORD: getENV.DB_PASSWORD,
  DB_LOGGER: getENV.DB_LOGGER,
  DB_MONGOOSE_HOST: getENV.DB_MONGOOSE_HOST,
  DB_MONGOOSE_PORT: getENV.DB_MONGOOSE_PORT,
  DB_MONGOOSE_NAME: getENV.DB_MONGOOSE_NAME,
  DB_MONGOOSE_USERNAME: getENV.DB_MONGOOSE_USERNAME,
  DB_MONGOOSE_PASSWORD: getENV.DB_MONGOOSE_PASSWORD,
  DB_MONGOOSE_DRIVER: getENV.DB_MONGOOSE_DRIVER,
  DB_MONGOOSE_AUTH: getENV.DB_MONGOOSE_AUTH,
  DB_MONGOOSE_EXTRA_PARAMS: getENV.DB_MONGOOSE_EXTRA_PARAMS,
  DB_MONGOOSE_LOGGER: getENV.DB_MONGOOSE_LOGGER,
  EMAIL_SEED: getENV.EMAIL_SEED,
};
