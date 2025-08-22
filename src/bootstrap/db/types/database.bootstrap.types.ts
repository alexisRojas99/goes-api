export interface AdapterORM {
  initConnection(): unknown;
  testConnection(): Promise<boolean>;
  closeConnection(): Promise<void>;
}
