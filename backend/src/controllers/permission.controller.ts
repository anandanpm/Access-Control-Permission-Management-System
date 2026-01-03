import { Response } from 'express';
import { AuthRequest } from '../middleware/auth.middleware';
import { PermissionService } from '../services/permission.service';

const permissionService = new PermissionService();

export const getAllPermissions = async (_req: AuthRequest, res: Response): Promise<void> => {
    try {
        const permissions = await permissionService.getAllPermissions();
        res.json({ permissions });
    } catch (error: any) {
        res.status(500).json({ error: error.message });
    }
};

export const getMyPermissions = async (req: AuthRequest, res: Response): Promise<void> => {
    try {
        const userId = req.user?.userId!;
        const permissions = await permissionService.getUserPermissions(userId);
        res.json({ permissions });
    } catch (error: any) {
        res.status(500).json({ error: error.message });
    }
};
