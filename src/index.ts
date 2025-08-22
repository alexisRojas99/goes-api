import express, { Application } from 'express';
import cors from 'cors';
import cookieParser from 'cookie-parser';
import i18n from 'i18n';
import expressUseragent from 'express-useragent';
import helmet from 'helmet';
import compression from 'compression';
import { LANGUAGE_ALLOWED, LANGUAGE_DEFAULT, LANGUAGE_EN, PRODUCTION } from '@constants/index';
import configEnv from '@constants/config.env';
import routerAPI from '@routes/index';
import statusAPI from '@routes/status';
import Handlers from '@helpers/handlers';

class ExpressServer {
  public app: Application;
  public path: string;

  constructor() {
    this.app = express();
    this.path = '/api';
    this.initConfig();
  }

  private initConfig() {
    this.app.use(express.urlencoded({ extended: true, limit: '2mb' }));
    this.app.use(express.json({ limit: '2mb' }));
    this.app.use(express.text({ limit: '2mb' }));
    this.app.use(cookieParser());
    this.app.use(compression());

    this.initI18n();
    this.initMiddlewares();
    this.initRoutes();
    this.initHandlers();
  }

  private initI18n() {
    i18n.configure({
      locales: [LANGUAGE_EN, LANGUAGE_DEFAULT],
      directory: `${__dirname}/locales`,
      defaultLocale: LANGUAGE_DEFAULT,
      autoReload: configEnv.APP_ENV !== PRODUCTION,
      updateFiles: true,
      syncFiles: true,
      objectNotation: true,
    });

    this.app.use(i18n.init);

    this.app.use((req, _res, next) => {
      let locale = req.headers['accept-language'] as string;
      locale = LANGUAGE_ALLOWED.includes(locale) ? locale : LANGUAGE_DEFAULT;
      i18n.setLocale(req, locale);
      next();
    });
  }

  private initMiddlewares() {
    this.app.use(express.static('public'));
    this.app.use(expressUseragent.express());
    this.app.use(helmet());
    this.app.use(
      cors({
        origin: '*',
        methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH'],
        allowedHeaders: ['Content-Type', 'Authorization', 'timezone', 'API-Key'],
      }),
    );
  }

  private initRoutes() {
    this.app.use(this.path, routerAPI);
    this.app.use(`${this.path}/status`, statusAPI);
    if (typeof JSON.parse(configEnv.APP_DOCS) === 'boolean' && JSON.parse(configEnv.APP_DOCS)) {
      import('@routes/swagger').then((openapi: any) => {
        this.app.use('/api/v1', openapi.default);
      });
    }
  }

  private initHandlers() {
    this.app.use(Handlers.handlerErrorMiddleware);
    this.app.use(Handlers.handleError);
  }
}

export default new ExpressServer();
