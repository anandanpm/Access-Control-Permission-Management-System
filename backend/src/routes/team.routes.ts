import { Router } from 'express';
import * as teamController from '../controllers/team.controller';
import { authenticate, requireAdmin } from '../middleware/auth.middleware';
import { requirePermission } from '../middleware/permission.middleware';
import { PermissionAction, PermissionResource } from '../types/enums';

const router = Router();

// All routes require authentication
router.use(authenticate);

// Get all teams - requires VIEW TEAMS permission
router.get(
    '/',
    requirePermission(PermissionAction.VIEW, PermissionResource.TEAMS),
    teamController.getAllTeams
);

// Get team by ID - requires VIEW TEAMS permission
router.get(
    '/:id',
    requirePermission(PermissionAction.VIEW, PermissionResource.TEAMS),
    teamController.getTeamById
);

// Create team - admin only
router.post('/', requireAdmin, teamController.createTeam);

// Update team - admin only
router.put('/:id', requireAdmin, teamController.updateTeam);

// Delete team - admin only
router.delete('/:id', requireAdmin, teamController.deleteTeam);

export default router;
