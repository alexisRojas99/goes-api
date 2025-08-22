import TaskService from './task.service';
import TaskController from './task.controller';

class DependencyContainer {
  static getTaskController(): TaskController {
    const taskService = new TaskService();
    return new TaskController(taskService);
  }
}

export default DependencyContainer;
