import UserService from './user.service';
import UserRepository from './schemas/user.repository';
import UserController from './user.controller';

class DependencyContainer {
  static getUserController(): UserController {
    const userRepository = new UserRepository();
    const userService = new UserService(userRepository);
    return new UserController(userService);
  }
}

export default DependencyContainer;
