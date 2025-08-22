import '@bootstrap/db/sequelize/models';
import { Model, ModelStatic } from 'sequelize';
import { findAndPagination } from '@src/helpers/pagination';
import BadRequestException from '@src/helpers/handlers/bad.request.exception';
import dayjs from 'dayjs';
import utc from 'dayjs/plugin/utc';
import timezone from 'dayjs/plugin/timezone';

dayjs.extend(utc);
dayjs.extend(timezone);

export default class SequelizeRepository {
  public model: ModelStatic<Model>;

  constructor(model: ModelStatic<Model>) {
    this.model = model;
  }

  public async findAndPagination(page: number, perPage: number, filters?: object): Promise<object> {
    return findAndPagination(page, perPage, this.model, filters);
  }

  public async findById(id: number, filters?: object): Promise<object> {
    const data = await this.model.findByPk(id, {
      ...filters,
    });
    if (!data) throw new BadRequestException(`ID ${id} Not found`);

    return data;
  }

  public async create(data: object): Promise<object> {
    const newData = await this.model.create({ ...data });

    return newData.toJSON();
  }

  public async update(id: number, data: object, where?: object, options?: object): Promise<object> {
    const dataToUpdate = await this.findById(id);

    const filteredData = dataToUpdate;
    const newData = { ...filteredData, ...data };

    await this.model.update(
      {
        ...newData,
        updated_at: dayjs().tz(),
      },
      {
        where: { ...where },
        ...options,
      },
    );

    return this.findById(id);
  }

  public async delete(id: number, where?: object): Promise<boolean> {
    await this.findById(id);

    const data = await this.model.update(
      {
        is_deleted: true,
        updated_at: dayjs().tz(),
      },
      {
        where: { ...where },
      },
    );

    return data[0] === 1;
  }
}
