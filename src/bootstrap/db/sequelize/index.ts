import SequelizeORM from '@src/bootstrap/db/sequelize/config';

const sequelize = new SequelizeORM().initConnection();

export default sequelize;
export { sequelize };
