import { Response, NextFunction } from 'express';
import { AuthRequest } from './auth.middleware';
import { PermissionService } from '../services/permission.service';
import { UserRepository } from '../repositories/user.repository';
import { PermissionAction, PermissionResource, PermissionScope } from '../types/enums';

const permissionService = new PermissionService();
const userRepository = new UserRepository();

export const requirePermission = (action: PermissionAction, resource: PermissionResource) => {
    return async (req: AuthRequest, res: Response, next: NextFunction): Promise<void> => {
        try {
            const userId = req.user?.userId;

            if (!userId) {
                res.status(401).json({ error: 'Unauthorized' });
                return;
            }

            const result = await permissionService.hasPermission(userId, action, resource);

            if (!result.hasPermission) {
                res.status(403).json({
                    error: 'Forbidden - You do not have permission to perform this action',
                    required: `${action} ${resource}`
                });
                return;
            }

            // Attach scope to request for controllers to use
            (req as any).permissionScope = result.scope;

            next();
        } catch (error) {
            res.status(500).json({ error: 'Error checking permissions' });
        }
    };
};

export const checkScopeAccess = async (
    req: AuthRequest,
    _res: Response,
    targetUserId?: string
): Promise<boolean> => {
    const requestingUserId = req.user?.userId;
    const scope = (req as any).permissionScope as PermissionScope;

    if (!requestingUserId || !scope) {
        return false;
    }

    // Get requesting user's team
    const requestingUser = await userRepository.findById(requestingUserId);

    if (scope === PermissionScope.GLOBAL) {
        return true;
    }

    if (scope === PermissionScope.SELF) {
        return requestingUserId === targetUserId;
    }

    if (scope === PermissionScope.TEAM && targetUserId) {
        if (!requestingUser?.teamId) {
            return false;
        }

        const targetUser = await userRepository.findById(targetUserId);
        if (!targetUser?.teamId) {
            return false;
        }

        return requestingUser.teamId.toString() === targetUser.teamId.toString();
    }

    return false;
};
