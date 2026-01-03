import { Permission, IPermission } from '../models/permission.model';
import { PermissionAction, PermissionResource } from '../types/enums';

export class PermissionRepository {
    async findAll(): Promise<IPermission[]> {
        return Permission.find().exec();
    }

    async findById(id: string): Promise<IPermission | null> {
        return Permission.findById(id).exec();
    }

    async findByIds(ids: string[]): Promise<IPermission[]> {
        return Permission.find({ _id: { $in: ids } }).exec();
    }

    async findByName(name: string): Promise<IPermission | null> {
        return Permission.findOne({ name }).exec();
    }

    async findByActionAndResource(
        action: PermissionAction,
        resource: PermissionResource
    ): Promise<IPermission | null> {
        return Permission.findOne({ action, resource }).exec();
    }

    async create(permissionData: Partial<IPermission>): Promise<IPermission> {
        const permission = new Permission(permissionData);
        return permission.save();
    }

    async update(id: string, permissionData: Partial<IPermission>): Promise<IPermission | null> {
        return Permission.findByIdAndUpdate(id, permissionData, { new: true }).exec();
    }

    async delete(id: string): Promise<IPermission | null> {
        return Permission.findByIdAndDelete(id).exec();
    }
}
