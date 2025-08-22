interface Task {
  id: number;
  title: string;
  description: string;
  status: 'pendiente' | 'completado';
}

const tasks: Task[] = [];
let nextId = 1;

export default class TaskService {
  constructor() {}

  async create(req: any): Promise<{ error?: string; message?: string; task?: Task }> {
    const { title, description, status } = req.body;
    if (!title || !description || !['pendiente', 'completado'].includes(status)) {
      return { error: 'Invalid input' };
    }
    const task: Task = { id: nextId++, title, description, status };
    tasks.push(task);
    return {
      message: 'Task created successfully',
      task,
    };
  }

  async list(status?: string): Promise<Task[]> {
    if (status && (status === 'pendiente' || status === 'completado')) {
      return tasks.filter((task) => task.status === status);
    }
    return tasks;
  }

  async update(id: number, data: Partial<Omit<Task, 'id'>>): Promise<{ error?: string; task?: Task }> {
    const task = tasks.find((t) => t.id === id);
    if (!task) {
      return { error: 'Task not found' };
    }
    if (data.title !== undefined) task.title = data.title;
    if (data.description !== undefined) task.description = data.description;
    if (data.status !== undefined && ['pendiente', 'completado'].includes(data.status)) task.status = data.status;
    return { task };
  }

  async delete(id: number): Promise<{ error?: string; message?: string }> {
    const index = tasks.findIndex((t) => t.id === id);
    if (index === -1) {
      return { error: 'Task not found' };
    }
    tasks.splice(index, 1);
    return { message: 'Task deleted successfully' };
  }
}
