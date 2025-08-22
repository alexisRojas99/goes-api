import 'dotenv/config';
import './constants/path.resolvers';
import logger from '@helpers/logger';
import ServerBootstrap from '@bootstrap/server/server.bootstrap';
// import DatabaseBootstrap from '@bootstrap/db/database.bootstrap';
import ApplicationServer from './index';
// import SequelizeORM from '@bootstrap/db/sequelize/config';

(async () => {
  const serverBootstrap = new ServerBootstrap(ApplicationServer.app);
  // const sequelizeBootstrap = new DatabaseBootstrap(new SequelizeORM());

  try {
    await serverBootstrap.initialize();
    // await sequelizeBootstrap.initialize();
  } catch (err) {
    logger.error(err);
    // sequelizeBootstrap.close();
    process.exit(1);
  }
})();
