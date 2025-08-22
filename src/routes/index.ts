import { Router } from 'express';
import routesUser from '@modules/user/user.router';
import routesTask from '@modules/task/task.router';

const router = Router();

router.use('/v1/users', [], routesUser);
router.use('/v1/tasks', [], routesTask);

export default router;
