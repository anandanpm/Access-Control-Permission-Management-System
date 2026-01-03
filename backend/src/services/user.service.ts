import mongoose from 'mongoose';
import { UserRepository } from '../repositories/user.repository';
import { UserRoleRepository } from '../repositories/user-role.repository';
import { UserPermissionRepository } from '../repositories/user-permission.repository';
import { AuditLogRepository } from '../repositories/audit-log.repository';
import { hashPassword } from '../utils/password.util';
import { IUser } from '../models/user.model';
import { PermissionScope } from '../types/enums';

export class UserService {
    private userRepository: UserRepository;
    private userRoleRepository: UserRoleRepository;
    private userPermissionRepository: UserPermissionRepository;
    private auditLogRepository: AuditLogRepository;

    constructor() {
        this.userRepository = new UserRepository();
        this.userRoleRepository = new UserRoleRepository();
        this.userPermissionRepository = new UserPermissionRepository();
        this.auditLogRepository = new AuditLogRepository();
    }

    async getAllUsers(requestingUserId?: string, scope?: PermissionScope, teamId?: string): Promise<IUser[]> {
        if (scope === PermissionScope.SELF && requestingUserId) {
            const user = await this.userRepository.findById(requestingUserId);
            return user ? [user] : [];
        }

        if (scope === PermissionScope.TEAM && teamId) {
            return this.userRepository.findByTeam(teamId);
        }

        // GLOBAL scope or no scope restriction
        return this.userRepository.findAll();
    }

    async getUserById(id: string): Promise<IUser | null> {
        const user = await this.userRepository.findById(id);
        if (user) {
            const userObj = user.toObject();
            delete (userObj as any).password;
            return userObj as any;
        }
        return null;
    }

    async createUser(
        userData: { email: string; password: string; name: string; isAdmin?: boolean; teamId?: string },
        createdBy: string
    ): Promise<IUser> {
        const existingUser = await this.userRepository.findByEmail(userData.email);
        if (existingUser) {
            throw new Error('User already exists with this email');
        }

        const hashedPassword = await hashPassword(userData.password);
        const user = await this.userRepository.create({
            ...userData,
            password: hashedPassword,
            teamId: userData.teamId ? new mongoose.Types.ObjectId(userData.teamId) : undefined,
        } as any);

        await this.auditLogRepository.create({
            userId: new mongoose.Types.ObjectId(createdBy),
            action: 'CREATE',
            resource: 'USER',
            resourceId: user._id.toString(),
            changes: { email: userData.email, name: userData.name, isAdmin: userData.isAdmin },
        });

        const userObj = user.toObject();
        delete (userObj as any).password;
        return userObj as any;
    }

    async updateUser(
        id: string,
        userData: Partial<IUser>,
        updatedBy: string
    ): Promise<IUser | null> {
        if (userData.password) {
            userData.password = await hashPassword(userData.password);
        }

        const user = await this.userRepository.update(id, userData);

        if (user) {
            await this.auditLogRepository.create({
                userId: new mongoose.Types.ObjectId(updatedBy),
                action: 'UPDATE',
                resource: 'USER',
                resourceId: id,
                changes: userData,
            });

            const userObj = user.toObject();
            delete (userObj as any).password;
            return userObj as any;
        }

        return null;
    }

    async deleteUser(id: string, deletedBy: string): Promise<boolean> {
        // Delete associated roles and permissions first
        await this.userRoleRepository.deleteByUserId(id);
        await this.userPermissionRepository.deleteByUserId(id);

        const user = await this.userRepository.delete(id);

        if (user) {
            await this.auditLogRepository.create({
                userId: new mongoose.Types.ObjectId(deletedBy),
                action: 'DELETE',
                resource: 'USER',
                resourceId: id,
                changes: { deletedUser: user.email },
            });
            return true;
        }

        return false;
    }

    async assignRole(
        userId: string,
        roleId: string,
        startDate?: Date,
        expirationDate?: Date,
        assignedBy?: string
    ): Promise<any> {
        const existing = await this.userRoleRepository.findByUserAndRole(userId, roleId);
        if (existing) {
            throw new Error('Role already assigned to user');
        }

        const userRole = await this.userRoleRepository.create({
            userId,
            roleId,
            startDate,
            expirationDate,
        } as any);

        if (assignedBy) {
            await this.auditLogRepository.create({
                userId: new mongoose.Types.ObjectId(assignedBy),
                action: 'ASSIGN_ROLE',
                resource: 'USER',
                resourceId: userId,
                changes: { roleId, startDate, expirationDate },
            });
        }

        return userRole;
    }

    async removeRole(userId: string, roleId: string, removedBy?: string): Promise<boolean> {
        const result = await this.userRoleRepository.deleteByUserAndRole(userId, roleId);

        if (result.deletedCount > 0 && removedBy) {
            await this.auditLogRepository.create({
                userId: new mongoose.Types.ObjectId(removedBy),
                action: 'REMOVE_ROLE',
                resource: 'USER',
                resourceId: userId,
                changes: { roleId },
            });
            return true;
        }

        return false;
    }

    async assignTeam(userId: string, teamId: string | null, assignedBy?: string): Promise<IUser | null> {
        const user = await this.userRepository.assignTeam(userId, teamId);

        if (user && assignedBy) {
            await this.auditLogRepository.create({
                userId: new mongoose.Types.ObjectId(assignedBy),
                action: 'ASSIGN_TEAM',
                resource: 'USER',
                resourceId: userId,
                changes: { teamId },
            });
        }

        if (user) {
            const userObj = user.toObject();
            delete (userObj as any).password;
            return userObj as any;
        }

        return null;
    }

    async assignPermission(
        userId: string,
        permissionId: string,
        startDate?: Date,
        expirationDate?: Date,
        assignedBy?: string
    ): Promise<any> {
        const existing = await this.userPermissionRepository.findByUserAndPermission(userId, permissionId);
        if (existing) {
            throw new Error('Permission already directly assigned to user');
        }

        const userPermission = await this.userPermissionRepository.create({
            userId,
            permissionId,
            startDate,
            expirationDate,
        } as any);

        if (assignedBy) {
            await this.auditLogRepository.create({
                userId: new mongoose.Types.ObjectId(assignedBy),
                action: 'ASSIGN_PERMISSION',
                resource: 'USER',
                resourceId: userId,
                changes: { permissionId, startDate, expirationDate },
            });
        }

        return userPermission;
    }

    async removePermission(userId: string, permissionId: string, removedBy?: string): Promise<boolean> {
        const result = await this.userPermissionRepository.deleteByUserAndPermission(userId, permissionId);

        if (result.deletedCount > 0 && removedBy) {
            await this.auditLogRepository.create({
                userId: new mongoose.Types.ObjectId(removedBy),
                action: 'REMOVE_PERMISSION',
                resource: 'USER',
                resourceId: userId,
                changes: { permissionId },
            });
            return true;
        }

        return false;
    }
}
