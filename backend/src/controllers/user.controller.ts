import { Response } from 'express';
import { AuthRequest } from '../middleware/auth.middleware';
import { UserService } from '../services/user.service';
import { body, validationResult } from 'express-validator';
import { PermissionScope } from '../types/enums';
import { checkScopeAccess } from '../middleware/permission.middleware';

const userService = new UserService();

export const getAllUsers = async (req: AuthRequest, res: Response): Promise<void> => {
    try {
        const scope = (req as any).permissionScope as PermissionScope;
        const userId = req.user?.userId;

        // Get user's team for TEAM scope
        let teamId: string | undefined;
        if (scope === PermissionScope.TEAM) {
            const user = await userService.getUserById(userId!);
            teamId = user?.teamId?.toString();
        }

        const users = await userService.getAllUsers(userId, scope, teamId);
        res.json({ users });
    } catch (error: any) {
        res.status(500).json({ error: error.message });
    }
};

export const getUserById = async (req: AuthRequest, res: Response): Promise<void> => {
    try {
        const { id } = req.params;

        // Check scope access
        const hasAccess = await checkScopeAccess(req, res, id);
        if (!hasAccess) {
            res.status(403).json({ error: 'Forbidden - Scope restriction' });
            return;
        }

        const user = await userService.getUserById(id);
        if (!user) {
            res.status(404).json({ error: 'User not found' });
            return;
        }

        res.json({ user });
    } catch (error: any) {
        res.status(500).json({ error: error.message });
    }
};

export const createUser = [
    body('email').isEmail().normalizeEmail(),
    body('password').isLength({ min: 6 }),
    body('name').trim().isLength({ min: 1 }),
    body('isAdmin').optional().isBoolean(),
    body('teamId').optional().isMongoId(),
    async (req: AuthRequest, res: Response): Promise<void> => {
        try {
            const errors = validationResult(req);
            if (!errors.isEmpty()) {
                res.status(400).json({ errors: errors.array() });
                return;
            }

            const { email, password, name, isAdmin, teamId } = req.body;
            const createdBy = req.user?.userId!;

            const user = await userService.createUser(
                { email, password, name, isAdmin, teamId },
                createdBy
            );

            res.status(201).json({ user });
        } catch (error: any) {
            res.status(400).json({ error: error.message });
        }
    },
];

export const updateUser = [
    body('email').optional().isEmail().normalizeEmail(),
    body('password').optional().isLength({ min: 6 }),
    body('name').optional().trim().isLength({ min: 1 }),
    body('isAdmin').optional().isBoolean(),
    body('teamId').optional().isMongoId(),
    async (req: AuthRequest, res: Response): Promise<void> => {
        try {
            const errors = validationResult(req);
            if (!errors.isEmpty()) {
                res.status(400).json({ errors: errors.array() });
                return;
            }

            const { id } = req.params;

            // Check scope access
            const hasAccess = await checkScopeAccess(req, res, id);
            if (!hasAccess) {
                res.status(403).json({ error: 'Forbidden - Scope restriction' });
                return;
            }

            const updatedBy = req.user?.userId!;
            const user = await userService.updateUser(id, req.body, updatedBy);

            if (!user) {
                res.status(404).json({ error: 'User not found' });
                return;
            }

            res.json({ user });
        } catch (error: any) {
            res.status(400).json({ error: error.message });
        }
    },
];

export const deleteUser = async (req: AuthRequest, res: Response): Promise<void> => {
    try {
        const { id } = req.params;

        // Check scope access
        const hasAccess = await checkScopeAccess(req, res, id);
        if (!hasAccess) {
            res.status(403).json({ error: 'Forbidden - Scope restriction' });
            return;
        }

        const deletedBy = req.user?.userId!;
        const success = await userService.deleteUser(id, deletedBy);

        if (!success) {
            res.status(404).json({ error: 'User not found' });
            return;
        }

        res.json({ message: 'User deleted successfully' });
    } catch (error: any) {
        res.status(500).json({ error: error.message });
    }
};

export const assignRole = [
    body('roleId').isMongoId(),
    body('startDate').optional().isISO8601(),
    body('expirationDate').optional().isISO8601(),
    async (req: AuthRequest, res: Response): Promise<void> => {
        try {
            const errors = validationResult(req);
            if (!errors.isEmpty()) {
                res.status(400).json({ errors: errors.array() });
                return;
            }

            const { id } = req.params;
            const { roleId, startDate, expirationDate } = req.body;
            const assignedBy = req.user?.userId!;

            const userRole = await userService.assignRole(
                id,
                roleId,
                startDate ? new Date(startDate) : undefined,
                expirationDate ? new Date(expirationDate) : undefined,
                assignedBy
            );

            res.status(201).json({ userRole });
        } catch (error: any) {
            res.status(400).json({ error: error.message });
        }
    },
];

export const removeRole = async (req: AuthRequest, res: Response): Promise<void> => {
    try {
        const { id, roleId } = req.params;
        const removedBy = req.user?.userId!;

        const success = await userService.removeRole(id, roleId, removedBy);

        if (!success) {
            res.status(404).json({ error: 'Role assignment not found' });
            return;
        }

        res.json({ message: 'Role removed successfully' });
    } catch (error: any) {
        res.status(500).json({ error: error.message });
    }
};

export const assignTeam = [
    body('teamId').isMongoId(),
    async (req: AuthRequest, res: Response): Promise<void> => {
        try {
            const errors = validationResult(req);
            if (!errors.isEmpty()) {
                res.status(400).json({ errors: errors.array() });
                return;
            }

            const { id } = req.params;
            const { teamId } = req.body;
            const assignedBy = req.user?.userId!;

            const user = await userService.assignTeam(id, teamId, assignedBy);

            if (!user) {
                res.status(404).json({ error: 'User not found' });
                return;
            }

            res.json({ user });
        } catch (error: any) {
            res.status(400).json({ error: error.message });
        }
    },
];

export const assignPermission = [
    body('permissionId').isMongoId(),
    body('startDate').optional().isISO8601(),
    body('expirationDate').optional().isISO8601(),
    async (req: AuthRequest, res: Response): Promise<void> => {
        try {
            const errors = validationResult(req);
            if (!errors.isEmpty()) {
                res.status(400).json({ errors: errors.array() });
                return;
            }

            const { id } = req.params;
            const { permissionId, startDate, expirationDate } = req.body;
            const assignedBy = req.user?.userId!;

            const userPermission = await userService.assignPermission(
                id,
                permissionId,
                startDate ? new Date(startDate) : undefined,
                expirationDate ? new Date(expirationDate) : undefined,
                assignedBy
            );

            res.status(201).json({ userPermission });
        } catch (error: any) {
            res.status(400).json({ error: error.message });
        }
    },
];

export const removePermission = async (req: AuthRequest, res: Response): Promise<void> => {
    try {
        const { id, permissionId } = req.params;
        const removedBy = req.user?.userId!;

        const success = await userService.removePermission(id, permissionId, removedBy);

        if (!success) {
            res.status(404).json({ error: 'Direct permission assignment not found' });
            return;
        }

        res.json({ message: 'Permission removed successfully' });
    } catch (error: any) {
        res.status(500).json({ error: error.message });
    }
};
