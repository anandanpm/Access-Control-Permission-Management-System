import { UserRoleRepository } from '../repositories/user-role.repository';
import { UserPermissionRepository } from '../repositories/user-permission.repository';
import { PermissionRepository } from '../repositories/permission.repository';
import { IPermission } from '../models/permission.model';
import { PermissionAction, PermissionResource, PermissionScope } from '../types/enums';

export class PermissionService {
    private userRoleRepository: UserRoleRepository;
    private userPermissionRepository: UserPermissionRepository;
    private permissionRepository: PermissionRepository;

    constructor() {
        this.userRoleRepository = new UserRoleRepository();
        this.userPermissionRepository = new UserPermissionRepository();
        this.permissionRepository = new PermissionRepository();
    }

    async getUserPermissions(userId: string): Promise<IPermission[]> {
        const permissions: Map<string, IPermission> = new Map();

        // Get permissions from roles
        const userRoles = await this.userRoleRepository.findActiveByUserId(userId);
        for (const userRole of userRoles) {
            const role = userRole.roleId as any;
            if (role && role.permissions) {
                for (const permission of role.permissions) {
                    permissions.set(permission._id.toString(), permission);
                }
            }
        }

        // Get direct permissions (these can override role permissions)
        const userPermissions = await this.userPermissionRepository.findActiveByUserId(userId);
        for (const userPermission of userPermissions) {
            const permission = userPermission.permissionId as any;
            if (permission) {
                permissions.set(permission._id.toString(), permission);
            }
        }

        return Array.from(permissions.values());
    }

    async hasPermission(
        userId: string,
        action: PermissionAction,
        resource: PermissionResource
    ): Promise<{ hasPermission: boolean; scope?: PermissionScope }> {
        const permissions = await this.getUserPermissions(userId);

        const matchingPermissions = permissions.filter(
            (p) => p.action === action && p.resource === resource
        );

        if (matchingPermissions.length === 0) {
            return { hasPermission: false };
        }

        // Prioritize scope: GLOBAL > TEAM > SELF
        const scopes = matchingPermissions.map(p => p.scope);
        let bestScope = PermissionScope.SELF;

        if (scopes.includes(PermissionScope.GLOBAL)) {
            bestScope = PermissionScope.GLOBAL;
        } else if (scopes.includes(PermissionScope.TEAM)) {
            bestScope = PermissionScope.TEAM;
        }

        return { hasPermission: true, scope: bestScope };
    }

    async checkScopeAccess(
        requestingUserId: string,
        targetUserId: string,
        requestingUserTeamId: string | null | undefined,
        scope: PermissionScope
    ): Promise<boolean> {
        switch (scope) {
            case PermissionScope.SELF:
                return requestingUserId === targetUserId;

            case PermissionScope.TEAM:
                if (!requestingUserTeamId) return false;
                // User should be able to access users in their team
                // This will be validated at the controller level with target user's team
                return true;

            case PermissionScope.GLOBAL:
                return true;

            default:
                return false;
        }
    }

    async getAllPermissions(): Promise<IPermission[]> {
        return this.permissionRepository.findAll();
    }
}
