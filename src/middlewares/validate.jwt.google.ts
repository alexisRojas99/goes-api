import { google } from 'googleapis';
import { NextFunction, Request, Response } from 'express';
import RequestException from '@src/helpers/handlers/request.exception';
import { UNAUTHORIZED } from 'http-status';
import Handlers from '@src/helpers/handlers';

export const verifyGoogleToken = async (req: Request | any, res: Response, next: NextFunction) => {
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

    const oauth2Client = new google.auth.OAuth2();

    oauth2Client.setCredentials({ access_token: token, token_type: 'Bearer' });

    const oauth2 = google.oauth2({
      auth: oauth2Client,
      version: 'v2',
    });

    const payload = await oauth2.userinfo.get();

    if (!payload) throw new Error('Invalid token payload');

    const { data } = payload;

    req.user = data;

    next();
  } catch (err) {
    Handlers.handleError(err, req, res, next);
  }
};
