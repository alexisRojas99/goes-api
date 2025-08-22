/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable @typescript-eslint/no-unused-vars */
import logger from '@helpers/logger';
import { Request, Response, NextFunction } from 'express';

export default class Handlers {
  static handlerErrorMiddleware(err: any, req: Request, res: Response, next: NextFunction) {
    logger.error(err);
    next(err);
  }

  static handleError(err: any, req: Request, res: Response, next: NextFunction) {
    res.status(err.statusCode || 500).json({
      status: 'ERROR',
      message: err.message,
    });
  }
}
