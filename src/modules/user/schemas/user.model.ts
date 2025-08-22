/* eslint-disable @typescript-eslint/no-var-requires */
import { Model, DataTypes } from 'sequelize';
import { sequelize } from '@src/bootstrap/db/sequelize';

class Users extends Model {
  declare id_user: number;
  declare username: string;
  declare email: string;
  declare password: string;
  declare first_name: string;
  declare last_name: string;
  declare full_name?: string;
  declare is_active: boolean;
  declare is_suspended: boolean;
  declare max_viewers: number;
  declare created_at: Date;
  declare updated_at: Date;

  static associate(): void {}
}

Users.init(
  {
    id_user: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
      field: 'id_user',
    },
    username: {
      type: DataTypes.STRING(100),
      allowNull: false,
    },
    email: {
      type: DataTypes.STRING(100),
      allowNull: false,
      unique: true,
    },
    password: {
      type: DataTypes.STRING(255),
      allowNull: false,
    },
    first_name: {
      type: DataTypes.STRING(150),
      allowNull: false,
    },
    last_name: {
      type: DataTypes.STRING(150),
      allowNull: false,
    },
    full_name: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    is_active: {
      type: DataTypes.BOOLEAN,
      allowNull: false,
      defaultValue: true,
    },
    is_suspended: {
      type: DataTypes.BOOLEAN,
      allowNull: false,
      defaultValue: false,
    },
    max_viewers: {
      type: DataTypes.INTEGER,
      allowNull: false,
      defaultValue: 10,
    },
    created_at: {
      type: DataTypes.DATE,
      allowNull: false,
      defaultValue: DataTypes.NOW,
    },
    updated_at: {
      type: DataTypes.DATE,
      allowNull: false,
      defaultValue: DataTypes.NOW,
    },
  },
  {
    timestamps: true,
    createdAt: 'created_at',
    updatedAt: 'updated_at',
    sequelize,
    tableName: 'users',
    modelName: 'User',
    schema: 'public',
    indexes: [
      {
        unique: true,
        fields: ['email'],
        name: 'unq_users',
      },
    ],
  },
);

Users.associate = () => {};

export default Users;
