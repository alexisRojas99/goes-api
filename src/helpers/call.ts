import { Request, Response, NextFunction } from 'express';

type asyncExpressFunction = (req: Request, res: Response) => Promise<any>;

const Call = (method: asyncExpressFunction) => (req: Request, res: Response, next: NextFunction) => method(req, res).catch((err: any) => next(err));

export default Call;
