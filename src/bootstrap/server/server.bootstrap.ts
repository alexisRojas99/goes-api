import { Server, createServer } from 'http';
import { Application } from 'express';
import logger from '@helpers/logger';
import configEnv from '@constants/config.env';
import { Debugger, debug as Debug } from 'debug';

export default class ServerBootstrap {
  private server: Server;
  private debug: Debugger;

  constructor(app: Application) {
    this.server = createServer(app);
    this.debug = Debug('app:server');
  }

  async initialize(): Promise<boolean> {
    return new Promise((resolve, reject) => {
      this.server
        .listen(configEnv.APP_PORT, parseInt(configEnv.APP_HOST, 10))
        .on('listening', () => {
          this.debug(`Microservice running on http://${configEnv.APP_HOST}:${configEnv.APP_PORT} (${configEnv.APP_ENV})`);
          resolve(true);
        })
        .on('error', (err) => {
          reject(err);
          logger.error(err);
        });
    });
  }
}
