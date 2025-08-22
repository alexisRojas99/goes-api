import { Router } from 'express';
import Call from '@helpers/call';
import DependencyContainer from './index';

const router = Router();

const taskController = DependencyContainer.getTaskController();

router.post('/', [], Call(taskController.create.bind(taskController)));
router.get('/', [], Call(taskController.list.bind(taskController)));
router.put('/:id', [], Call(taskController.update.bind(taskController)));
router.delete('/:id', [], Call(taskController.delete.bind(taskController)));

export default router;
