import { Model, ModelStatic } from 'sequelize';

const setPagination = (page: number = 1, perPage: number = 10) => {
  const offset = (Number(page) - 1) * Number(perPage);

  return {
    offset,
    limit: Number(perPage),
  };
};

const findAndPagination = async (page: number, perPage: number, model: ModelStatic<Model>, filters?: object): Promise<object> => {
  if (!page || page < 1) page = 1;
  if (!perPage || perPage < 1) perPage = 10;

  const pagination = setPagination(Number(page), Number(perPage));

  const count = await model.count(filters);

  const data = await model.findAll({ ...pagination, ...filters });

  const response = {
    totalPage: Math.ceil(count / Number(perPage)),
    page: Number(page),
    perPage: Number(perPage),
    data,
  };

  return response;
};

export { setPagination, findAndPagination };
