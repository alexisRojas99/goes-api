import logger from '@src/helpers/logger';
import UserModel from '@modules/user/schemas/user.repository';

const userModel = new UserModel();

export const initializerMock = async () => {
  await runDeleteMigrationsAndSeeders();
  await runMigrations();
  await runSeeders();
};

export const runMigrations = async () => {
  try {
    await userModel.model.sync({ force: true });

    logger.info('Sequelize => Migration completed successfully');
  } catch (err) {
    logger.error('Sequelize => Error running migrations: ', err);
    throw err;
  }
};

export const runSeeders = async () => {
  try {
    await userModel.model.bulkCreate([
      {
        username: 'admin@gmail.com',
      },
    ]);

    logger.info('Sequelize => Seeders completed successfully');
  } catch (err) {
    logger.error('Sequelize => Error running seeders: ', err);
    throw err;
  }
};

export const runDeleteMigrationsAndSeeders = async () => {
  try {
    await userModel.model.drop();
    logger.info('Sequelize => Database deleted successfully');
  } catch (err) {
    logger.error('Sequelize => Error deleting database: ', err);
    throw err;
  }
};
