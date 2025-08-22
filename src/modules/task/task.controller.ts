import { Request, Response } from 'express';
import httpStatus from 'http-status';
import TaskService from './task.service';

export default class TaskController {
  constructor(private readonly taskService: TaskService) {}

  public async create(req: Request, res: Response) {
    const resp = await this.taskService.create(req);
    if (resp.error) {
      return res.status(httpStatus.BAD_REQUEST).json(resp);
    }
    return res.status(httpStatus.CREATED).json(resp);
  }

  public async list(req: Request, res: Response) {
    const { status } = req.query;
    const tasks = await this.taskService.list(typeof status === 'string' ? status : undefined);
    return res.status(httpStatus.OK).json(tasks);
  }

  public async update(req: Request, res: Response) {
    const id = Number(req.params.id);
    const resp = await this.taskService.update(id, req.body);
    if (resp.error) {
      return res.status(httpStatus.NOT_FOUND).json(resp);
    }
    return res.status(httpStatus.OK).json(resp);
  }

  public async delete(req: Request, res: Response) {
    const id = Number(req.params.id);
    const resp = await this.taskService.delete(id);
    if (resp.error) {
      return res.status(httpStatus.NOT_FOUND).json(resp);
    }
    return res.status(httpStatus.OK).json(resp);
  }
}
