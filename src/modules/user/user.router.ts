import { Router } from 'express';
import Call from '@helpers/call';
import DependencyContainer from './index';
import validateAjv from '@src/middlewares/validate.ajv';
import { createUser } from './schemas/user.schema';

const router = Router();

const userController = DependencyContainer.getUserController();

router.post('/', [validateAjv(createUser)], Call(userController.create.bind(userController)));

export default router;
