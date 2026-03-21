import { Router } from 'express';
import { createUserController, getUsersController } from '../../controllers/UserController';
import { validateBody } from '../../middlewares/RequestValidator';
import { userRegisterSchema } from '../../schemas/UserSchema';
import { asyncHandler } from '../../utils/AsyncHandler';

const router = Router();

router.post('/', validateBody(userRegisterSchema), asyncHandler(createUserController));
router.get('/', asyncHandler(getUsersController));

export { router as UserRouter };