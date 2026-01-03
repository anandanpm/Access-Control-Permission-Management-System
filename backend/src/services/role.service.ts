import { RoleRepository } from '../repositories/role.repository';
import { AuditLogRepository } from '../repositories/audit-log.repository';
import { IRole } from '../models/role.model';

export class RoleService {
    private roleRepository: RoleRepository;
    private auditLogRepository: AuditLogRepository;

    constructor() {
        this.roleRepository = new RoleRepository();
        this.auditLogRepository = new AuditLogRepository();
    }

    async getAllRoles(): Promise<IRole[]> {
        return this.roleRepository.findAll();
    }

    async getRoleById(id: string): Promise<IRole | null> {
        return this.roleRepository.findById(id);
    }

    async createRole(
        roleData: { name: string; description?: string; permissions?: string[] },
        createdBy: string
    ): Promise<IRole> {
        const existing = await this.roleRepository.findByName(roleData.name);
        if (existing) {
            throw new Error('Role with this name already exists');
        }

        const role = await this.roleRepository.create(roleData);

        await this.auditLogRepository.create({
            userId: createdBy,
            action: 'CREATE',
            resource: 'ROLE',
            resourceId: role._id.toString(),
            changes: roleData,
        });

        return role;
    }

    async updateRole(
        id: string,
        roleData: Partial<IRole>,
        updatedBy: string
    ): Promise<IRole | null> {
        const role = await this.roleRepository.update(id, roleData);

        if (role) {
            await this.auditLogRepository.create({
                userId: updatedBy,
                action: 'UPDATE',
                resource: 'ROLE',
                resourceId: id,
                changes: roleData,
            });
        }

        return role;
    }

    async deleteRole(id: string, deletedBy: string): Promise<boolean> {
        const role = await this.roleRepository.delete(id);

        if (role) {
            await this.auditLogRepository.create({
                userId: deletedBy,
                action: 'DELETE',
                resource: 'ROLE',
                resourceId: id,
                changes: { deletedRole: role.name },
            });
            return true;
        }

        return false;
    }

    async addPermissions(roleId: string, permissionIds: string[], updatedBy: string): Promise<IRole | null> {
        const role = await this.roleRepository.addPermissions(roleId, permissionIds);

        if (role) {
            await this.auditLogRepository.create({
                userId: updatedBy,
                action: 'ADD_PERMISSIONS',
                resource: 'ROLE',
                resourceId: roleId,
                changes: { permissionIds },
            });
        }

        return role;
    }

    async removePermission(roleId: string, permissionId: string, updatedBy: string): Promise<IRole | null> {
        const role = await this.roleRepository.removePermission(roleId, permissionId);

        if (role) {
            await this.auditLogRepository.create({
                userId: updatedBy,
                action: 'REMOVE_PERMISSION',
                resource: 'ROLE',
                resourceId: roleId,
                changes: { permissionId },
            });
        }

        return role;
    }
}
