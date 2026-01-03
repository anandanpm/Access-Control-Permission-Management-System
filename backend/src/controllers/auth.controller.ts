import { Request, Response } from 'express';
import { AuthService } from '../services/auth.service';
import { body, validationResult } from 'express-validator';
import { AuthRequest } from '../middleware/auth.middleware';
import { UserRepository } from '../repositories/user.repository';

const authService = new AuthService();
const userRepository = new UserRepository();

export const register = [
    body('email').isEmail().normalizeEmail(),
    body('password').isLength({ min: 6 }),
    body('name').trim().isLength({ min: 1 }),
    async (req: Request, res: Response): Promise<void> => {
        try {
            const errors = validationResult(req);
            if (!errors.isEmpty()) {
                res.status(400).json({ errors: errors.array() });
                return;
            }

            const { email, password, name } = req.body;
            const result = await authService.register(email, password, name);

            res.status(201).json(result);
        } catch (error: any) {
            res.status(400).json({ error: error.message });
        }
    },
];

export const login = [
    body('email').isEmail().normalizeEmail(),
    body('password').notEmpty(),
    async (req: Request, res: Response): Promise<void> => {
        try {
            const errors = validationResult(req);
            if (!errors.isEmpty()) {
                res.status(400).json({ errors: errors.array() });
                return;
            }

            const { email, password } = req.body;
            const result = await authService.login(email, password);

            res.json(result);
        } catch (error: any) {
            res.status(401).json({ error: error.message });
        }
    },
];

export const getMe = async (req: AuthRequest, res: Response): Promise<void> => {
    try {
        const userId = req.user?.userId;
        if (!userId) {
            res.status(401).json({ error: 'Unauthorized' });
            return;
        }

        const user = await userRepository.findById(userId);
        if (!user) {
            res.status(404).json({ error: 'User not found' });
            return;
        }

        const userObj = user.toObject();
        delete (userObj as any).password;

        res.json({ user: userObj });
    } catch (error: any) {
        res.status(500).json({ error: error.message });
    }
};
