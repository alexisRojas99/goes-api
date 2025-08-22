import configEnv from '@constants/config.env';

const config: {
  connections: {
    motor: string;
    options: {
      db_host: string;
      db_port: number;
      db_name: string;
      db_username: string;
      db_password: string;
      db_logger: boolean;
    };
  };
} = {
  connections: {
    motor: configEnv.DB_MOTOR,
    options: {
      db_host: configEnv.DB_HOST,
      db_port: configEnv.DB_PORT,
      db_name: configEnv.DB_NAME,
      db_username: configEnv.DB_USERNAME,
      db_password: configEnv.DB_PASSWORD,
      db_logger: configEnv.DB_LOGGER,
    },
  },
};

export default config;
