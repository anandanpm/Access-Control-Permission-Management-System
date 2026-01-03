import { Router } from 'express';
import * as permissionController from '../controllers/permission.controller';
import { authenticate } from '../middleware/auth.middleware';

const router = Router();

// All routes require authentication
router.use(authenticate);

// Get all permissions - available to all authenticated users
router.get('/', permissionController.getAllPermissions);

// Get my permissions - user's effective permissions
router.get('/my-permissions', permissionController.getMyPermissions);

export default router;
