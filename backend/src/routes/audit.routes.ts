import { Router } from 'express';
import * as auditController from '../controllers/audit.controller';
import { authenticate, requireAdmin } from '../middleware/auth.middleware';
import { requirePermission } from '../middleware/permission.middleware';
import { PermissionAction, PermissionResource } from '../types/enums';

const router = Router();

// All routes require authentication and admin access
router.use(authenticate);
router.use(requireAdmin);

// Get all audit logs
router.get(
    '/',
    requirePermission(PermissionAction.VIEW, PermissionResource.AUDIT_LOGS),
    auditController.getAllLogs
);

// Get audit logs by user
router.get(
    '/user/:userId',
    requirePermission(PermissionAction.VIEW, PermissionResource.AUDIT_LOGS),
    auditController.getLogsByUser
);

// Get audit logs by resource
router.get(
    '/resource/:resource',
    requirePermission(PermissionAction.VIEW, PermissionResource.AUDIT_LOGS),
    auditController.getLogsByResource
);

export default router;
