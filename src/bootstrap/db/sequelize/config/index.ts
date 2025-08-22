import { Sequelize, Dialect } from 'sequelize';
import dbConfig from './config';
import logger from '@helpers/logger';
import { AdapterORM } from '@bootstrap/db/types/database.bootstrap.types';

export default class SequelizeORM implements AdapterORM {
  private static instance: Sequelize;

  constructor() {
    if (!SequelizeORM.instance) {
      const config = dbConfig.connections;

      SequelizeORM.instance = new Sequelize(config.options.db_name, config.options.db_username, config.options.db_password, {
        host: config.options.db_host,
        port: config.options.db_port,
        dialect: config.motor as Dialect,
        logging: config.options.db_logger,
      });
    }
  }

  initConnection(): Sequelize {
    return SequelizeORM.instance;
  }

  closeConnection(): Promise<void> {
    return this.initConnection().close();
  }

  testConnection(): Promise<boolean> {
    return new Promise((resolve, reject) => {
      this.initConnection()
        .authenticate()
        .then(() => {
          logger.info('Sequelize => Database connection has been established successfully');
          resolve(true);
        })
        .catch((err) => {
          reject(err);
          logger.error(err);
        });
    });
  }
}
