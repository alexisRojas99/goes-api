import configEnv from '@src/constants/config.env';
import Handlers from '@src/helpers/handlers';
import RequestException from '@src/helpers/handlers/request.exception';
import { NextFunction, Request, Response } from 'express';
import { UNAUTHORIZED } from 'http-status';
import jwt from 'jsonwebtoken';

declare module 'express-serve-static-core' {
  interface Request {
    user?: {
      username: string;
      email: string;
      first_name: string;
      last_name: string;
      full_name: string;
      is_suspended: boolean;
      max_viewers: number;
      iat: number;
      exp: number;
    };
  }
}

const generateJWT = (payload: object) =>
  new Promise((resolve, reject) => {
    jwt.sign(payload, configEnv.SECRET_KEY_JWT, { expiresIn: configEnv.EXPIRES_IN_JWT, algorithm: 'HS512' }, (err, token) => {
      if (err) reject(err);
      resolve(token);
    });
  });

const validateJWT = async (req: Request | any, res: Response, next: NextFunction) => {
  try {
    const authorization = req.header('authorization') as string;
    if (!authorization) throw new RequestException('No token provided', 'UNAUTHORIZED', UNAUTHORIZED);

    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    const [_, token] = authorization.split(' ');

    if (!token) {
      return res.status(UNAUTHORIZED).json({
        message: 'No token provided',
      });
    }

    const userInfo = jwt.verify(token, String(process.env.SECRET_KEY_JWT)) as { user: object };

    if (!userInfo) {
      throw new RequestException('User information does not exist', 'UNAUTHORIZED', UNAUTHORIZED);
    }

    req.user = userInfo;

    next();
  } catch (err) {
    Handlers.handleError(err, req, res, next);
  }
};

export { generateJWT, validateJWT };
