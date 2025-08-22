import SequelizeRepository from '@modules/shared/sequelize.repository';
import UserModel from './user.model';
import BadRequestException from '@src/helpers/handlers/bad.request.exception';

type UserProperties = keyof (typeof UserModel)['prototype'];

export default class UserRepository extends SequelizeRepository {
  constructor() {
    super(UserModel);
  }

  async userExists(where: import('sequelize').WhereOptions, excludeAttributes?: Array<string>): Promise<Record<UserProperties, any> | null> {
    const user = await this.model.findOne({
      where,
      attributes: {
        exclude: excludeAttributes || [],
      },
    });

    if (!user) {
      throw new BadRequestException('User not found');
    }

    return user ? user.toJSON() : null;
  }
}
