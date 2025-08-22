import { Request, Response } from 'express';
import httpStatus from 'http-status';
import UserService from './user.service';

export default class UserController {
  constructor(private readonly userService: UserService) {}

  public async create(req: Request, res: Response) {
    const resp = await this.userService.create(req);

    return res.status(httpStatus.CREATED).json(resp);
  }
}
