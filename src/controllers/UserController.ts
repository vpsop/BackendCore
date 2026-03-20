// src/modules/user/user.controller.ts

import { Request, Response, NextFunction } from 'express';
import { createUser, getUsers } from '../services/UserService';
import { z } from 'zod';
import { userRegisterSchema } from '../schemas/UserSchema';

type CreateUserDto = z.infer<typeof userRegisterSchema>;

export const createUserController = async (req: Request<{}, {}, CreateUserDto>, res: Response, next: NextFunction) => {
    try {
        const user = await createUser(req.body);
        return res.status(201).json({
            success: true,
            data: user,
        });
    } catch (err) {
        next(err);
    }
};

export const getUsersController = async (_req: Request, res: Response, next: NextFunction) => {
    try {
        const users = await getUsers();
        return res.json({
            success: true,
            data: users,
        });
    } catch (err) {
        next(err);
    }
};