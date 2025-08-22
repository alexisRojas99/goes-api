import UserRepository from './schemas/user.repository';

export default class UserService {
  constructor(private readonly userRepository: UserRepository) {}

  async create(req: any): Promise<object> {
    const data = req.body;

    return {
      message: 'User created successfully',
      user: data,
    };
  }
}
