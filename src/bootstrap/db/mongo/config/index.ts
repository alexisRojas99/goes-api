import mongoose, { Connection } from 'mongoose';
import configEnv from '@constants/config.env';
import logger from '@helpers/logger';
import { AdapterORM } from '@bootstrap/db/types/database.bootstrap.types';
import { PRODUCTION } from '@constants/index';

export default class MongooseORM implements AdapterORM {
  constructor() {}

  initConnection(): Connection {
    let mongoURL = `${configEnv.DB_MONGOOSE_DRIVER}://${configEnv.DB_MONGOOSE_USERNAME}:${configEnv.DB_MONGOOSE_PASSWORD}@${configEnv.DB_MONGOOSE_HOST}`;

    if (configEnv.APP_ENV !== PRODUCTION) {
      mongoURL += `:${configEnv.DB_MONGOOSE_PORT}/${configEnv.DB_MONGOOSE_NAME}?authSource=${configEnv.DB_MONGOOSE_AUTH}`;
      logger.info(`Mongoose => Connecting to ${mongoURL}`);
    } else mongoURL += `/${configEnv.DB_MONGOOSE_NAME}?${configEnv.DB_MONGOOSE_EXTRA_PARAMS}`;

    return mongoose.createConnection(mongoURL, {
      autoIndex: false,
      autoCreate: true,
    });
  }

  closeConnection(): Promise<void> {
    return mongoose.connection.close();
  }

  async testConnection(): Promise<boolean> {
    try {
      await this.initConnection();
      logger.info('Mongoose => Database connection has been established successfully');

      await this.closeConnection();

      return true;
    } catch (err) {
      logger.error(err);
      return false;
    }
  }
}
