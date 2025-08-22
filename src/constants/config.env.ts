import path from 'node:path';
import Joi from 'joi';
import dotenv from 'dotenv';
import logger from '@helpers/logger';

const validatorENV = Joi.string().allow('development', 'test', 'production').default('development');

const schemaAppENV = Joi.object({
  APP_ENV: validatorENV,
  APP_DOCS: Joi.boolean().default(false),
  BUILD_TYPE: Joi.equal('TS', 'WP'),
});

const { value } = schemaAppENV.validate(process.env);

// In production, prioritize environment variables from the platform
if (value.APP_ENV === 'production') {
  logger.info('Running in production mode. Using platform environment variables.');
} else {
  // In development or test, load from .env file
  let envFilePath = path.resolve(__dirname, '..', '..', `.env.${value.APP_ENV}`);

  if (value.APP_ENV === 'production' && value.BUILD_TYPE === 'WP') {
    envFilePath = path.resolve(__dirname, '..', `.env.${value.APP_ENV}`);
  }

  const envConfig = dotenv.config({ path: envFilePath });

  if (envConfig.error) {
    throw new Error(`Environment validation error: ${envConfig.error}`);
  }
}

const schemaVarsENV = Joi.object({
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
  EXPIRES_IN_JWT: Joi.string().default('1d'),
  SECRET_KEY_JWT: Joi.string().required(),
  GOOGLE_CLIENT_ID: Joi.string().required(),
}).unknown();

const { error, value: envVars } = schemaVarsENV.validate(process.env);

if (error) throw new Error(`Config validation error: ${error.message} in the environment variables`);

const schemaVarsENVRequired = Joi.object({
  APP_HOST: Joi.string().default('0.0.0.0'),
  APP_PORT: Joi.number().default(8000),
  TOKEN_SIGNATURE: Joi.string(),
})
  .unknown()
  .required();

const { error: errorReq, value: envVarsReq } = schemaVarsENVRequired.validate(process.env);

if (errorReq) throw new Error(`Config validation error: ${errorReq.message} in the environment variables`);

export default {
  APP_ENV: envVars.APP_ENV,
  APP_DOCS: envVars.APP_DOCS,
  APP_HOST: envVars.APP_HOST,
  APP_PORT: envVars.APP_PORT,
  DB_HOST: envVars.DB_HOST,
  DB_PORT: envVars.DB_PORT,
  DB_MOTOR: envVars.DB_MOTOR,
  DB_NAME: envVars.DB_NAME,
  DB_USERNAME: envVars.DB_USERNAME,
  DB_PASSWORD: envVars.DB_PASSWORD,
  DB_LOGGER: envVars.DB_LOGGER,
  DB_MONGOOSE_HOST: envVars.DB_MONGOOSE_HOST,
  DB_MONGOOSE_PORT: envVars.DB_MONGOOSE_PORT,
  DB_MONGOOSE_NAME: envVars.DB_MONGOOSE_NAME,
  DB_MONGOOSE_USERNAME: envVars.DB_MONGOOSE_USERNAME,
  DB_MONGOOSE_PASSWORD: envVars.DB_MONGOOSE_PASSWORD,
  DB_MONGOOSE_DRIVER: envVars.DB_MONGOOSE_DRIVER,
  DB_MONGOOSE_AUTH: envVars.DB_MONGOOSE_AUTH,
  DB_MONGOOSE_EXTRA_PARAMS: envVars.DB_MONGOOSE_EXTRA_PARAMS,
  DB_MONGOOSE_LOGGER: envVars.DB_MONGOOSE_LOGGER,
  TOKEN_SIGNATURE: envVarsReq.TOKEN_SIGNATURE,
  SECRET_KEY_JWT: envVars.SECRET_KEY_JWT,
  EXPIRES_IN_JWT: envVars.EXPIRES_IN_JWT,
  GOOGLE_CLIENT_ID: envVars.GOOGLE_CLIENT_ID,
};
