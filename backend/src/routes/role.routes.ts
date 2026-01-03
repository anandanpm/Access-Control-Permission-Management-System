import { Router } from 'express';
import * as roleController from '../controllers/role.controller';
import { authenticate, requireAdmin } from '../middleware/auth.middleware';
import { requirePermission } from '../middleware/permission.middleware';
import { PermissionAction, PermissionResource } from '../types/enums';

const router = Router();

// All routes require authentication
router.use(authenticate);

// Get all roles - requires VIEW ROLES permission
router.get(
    '/',
    requirePermission(PermissionAction.VIEW, PermissionResource.ROLES),
    roleController.getAllRoles
);

// Get role by ID - requires VIEW ROLES permission
router.get(
    '/:id',
    requirePermission(PermissionAction.VIEW, PermissionResource.ROLES),
    roleController.getRoleById
);

// Create role - admin only
router.post(
    '/',
    requireAdmin,
    requirePermission(PermissionAction.CREATE, PermissionResource.ROLES),
    roleController.createRole
);

// Update role - admin only
router.put(
    '/:id',
    requireAdmin,
    requirePermission(PermissionAction.EDIT, PermissionResource.ROLES),
    roleController.updateRole
);

// Delete role - admin only
router.delete(
    '/:id',
    requireAdmin,
    requirePermission(PermissionAction.DELETE, PermissionResource.ROLES),
    roleController.deleteRole
);

// Add permissions to role - admin only
router.post(
    '/:id/permissions',
    requireAdmin,
    requirePermission(PermissionAction.EDIT, PermissionResource.ROLES),
    roleController.addPermissions
);

// Remove permission from role - admin only
router.delete(
    '/:id/permissions/:permissionId',
    requireAdmin,
    requirePermission(PermissionAction.EDIT, PermissionResource.ROLES),
    roleController.removePermission
);

export default router;
