import { Router } from 'express';
import { createUserController, getUsersController } from '../../controllers/UserController';
import { validateBody } from '../../middlewares/RequestValidator';
import { userRegisterSchema } from '../../schemas/UserSchema';

const router = Router();


router.post('/', validateBody(userRegisterSchema), createUserController);

router.get('/', getUsersController);

export { router as UserRouter };