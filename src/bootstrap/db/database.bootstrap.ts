import { AdapterORM } from './types/database.bootstrap.types';

export default class DatabaseBootstrap {
  private ORM: AdapterORM;

  constructor(readonly useORM: AdapterORM) {
    this.ORM = useORM;
  }

  initialize(): Promise<boolean> {
    return this.ORM.testConnection();
  }

  close(): void {
    this.ORM.closeConnection();
  }
}
