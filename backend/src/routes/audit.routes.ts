import { Router } from 'express';
import * as auditController from '../controllers/audit.controller';
import { authenticate, requireAdmin } from '../middleware/auth.middleware';

const router = Router();

// All routes require authentication and admin access
router.use(authenticate);
router.use(requireAdmin);

// Get all audit logs
router.get('/', auditController.getAllLogs);

// Get audit logs by user
router.get('/user/:userId', auditController.getLogsByUser);

// Get audit logs by resource
router.get('/resource/:resource', auditController.getLogsByResource);

export default router;
