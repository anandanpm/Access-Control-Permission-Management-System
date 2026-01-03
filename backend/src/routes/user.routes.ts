import { Router } from 'express';
import * as userController from '../controllers/user.controller';
import { authenticate, requireAdmin } from '../middleware/auth.middleware';
import { requirePermission } from '../middleware/permission.middleware';
import { PermissionAction, PermissionResource } from '../types/enums';

const router = Router();

// All routes require authentication
router.use(authenticate);

// Get all users - requires VIEW USERS permission
router.get(
    '/',
    requirePermission(PermissionAction.VIEW, PermissionResource.USERS),
    userController.getAllUsers
);

// Get user by ID - requires VIEW USERS permission
router.get(
    '/:id',
    requirePermission(PermissionAction.VIEW, PermissionResource.USERS),
    userController.getUserById
);

// Create user - requires CREATE USERS permission and admin access
router.post(
    '/',
    requireAdmin,
    requirePermission(PermissionAction.CREATE, PermissionResource.USERS),
    userController.createUser
);

// Update user - requires EDIT USERS permission
router.put(
    '/:id',
    requirePermission(PermissionAction.EDIT, PermissionResource.USERS),
    userController.updateUser
);

// Delete user - requires DELETE USERS permission and admin access
router.delete(
    '/:id',
    requireAdmin,
    requirePermission(PermissionAction.DELETE, PermissionResource.USERS),
    userController.deleteUser
);

// Assign role to user - admin only
router.post('/:id/roles', requireAdmin, userController.assignRole);

// Remove role from user - admin only
router.delete('/:id/roles/:roleId', requireAdmin, userController.removeRole);

// Assign team to user - admin only
router.put('/:id/team', requireAdmin, userController.assignTeam);

// Assign direct permission to user - admin only
router.post('/:id/permissions', requireAdmin, userController.assignPermission);

// Remove direct permission from user - admin only
router.delete('/:id/permissions/:permissionId', requireAdmin, userController.removePermission);

export default router;
