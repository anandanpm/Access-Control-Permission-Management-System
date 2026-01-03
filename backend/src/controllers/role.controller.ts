import { Response } from 'express';
import { AuthRequest } from '../middleware/auth.middleware';
import { RoleService } from '../services/role.service';
import { body, validationResult } from 'express-validator';

const roleService = new RoleService();

export const getAllRoles = async (_req: AuthRequest, res: Response): Promise<void> => {
    try {
        const roles = await roleService.getAllRoles();
        res.json({ roles });
    } catch (error: any) {
        res.status(500).json({ error: error.message });
    }
};

export const getRoleById = async (req: AuthRequest, res: Response): Promise<void> => {
    try {
        const { id } = req.params;
        const role = await roleService.getRoleById(id);

        if (!role) {
            res.status(404).json({ error: 'Role not found' });
            return;
        }

        res.json({ role });
    } catch (error: any) {
        res.status(500).json({ error: error.message });
    }
};

export const createRole = [
    body('name').trim().isLength({ min: 1 }),
    body('description').optional().trim(),
    body('permissions').optional().isArray(),
    async (req: AuthRequest, res: Response): Promise<void> => {
        try {
            const errors = validationResult(req);
            if (!errors.isEmpty()) {
                res.status(400).json({ errors: errors.array() });
                return;
            }

            const { name, description, permissions } = req.body;
            const createdBy = req.user?.userId!;

            const role = await roleService.createRole({ name, description, permissions }, createdBy);

            res.status(201).json({ role });
        } catch (error: any) {
            res.status(400).json({ error: error.message });
        }
    },
];

export const updateRole = [
    body('name').optional().trim().isLength({ min: 1 }),
    body('description').optional().trim(),
    async (req: AuthRequest, res: Response): Promise<void> => {
        try {
            const errors = validationResult(req);
            if (!errors.isEmpty()) {
                res.status(400).json({ errors: errors.array() });
                return;
            }

            const { id } = req.params;
            const updatedBy = req.user?.userId!;

            const role = await roleService.updateRole(id, req.body, updatedBy);

            if (!role) {
                res.status(404).json({ error: 'Role not found' });
                return;
            }

            res.json({ role });
        } catch (error: any) {
            res.status(400).json({ error: error.message });
        }
    },
];

export const deleteRole = async (req: AuthRequest, res: Response): Promise<void> => {
    try {
        const { id } = req.params;
        const deletedBy = req.user?.userId!;

        const success = await roleService.deleteRole(id, deletedBy);

        if (!success) {
            res.status(404).json({ error: 'Role not found' });
            return;
        }

        res.json({ message: 'Role deleted successfully' });
    } catch (error: any) {
        res.status(500).json({ error: error.message });
    }
};

export const addPermissions = [
    body('permissionIds').isArray().notEmpty(),
    async (req: AuthRequest, res: Response): Promise<void> => {
        try {
            const errors = validationResult(req);
            if (!errors.isEmpty()) {
                res.status(400).json({ errors: errors.array() });
                return;
            }

            const { id } = req.params;
            const { permissionIds } = req.body;
            const updatedBy = req.user?.userId!;

            const role = await roleService.addPermissions(id, permissionIds, updatedBy);

            if (!role) {
                res.status(404).json({ error: 'Role not found' });
                return;
            }

            res.json({ role });
        } catch (error: any) {
            res.status(400).json({ error: error.message });
        }
    },
];

export const removePermission = async (req: AuthRequest, res: Response): Promise<void> => {
    try {
        const { id, permissionId } = req.params;
        const updatedBy = req.user?.userId!;

        const role = await roleService.removePermission(id, permissionId, updatedBy);

        if (!role) {
            res.status(404).json({ error: 'Role not found' });
            return;
        }

        res.json({ role });
    } catch (error: any) {
        res.status(500).json({ error: error.message });
    }
};
