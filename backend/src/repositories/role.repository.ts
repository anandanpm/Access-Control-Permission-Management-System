import { Role, IRole } from '../models/role.model';

export class RoleRepository {
    async findAll(): Promise<IRole[]> {
        return Role.find().populate('permissions').exec();
    }

    async findById(id: string): Promise<IRole | null> {
        return Role.findById(id).populate('permissions').exec();
    }

    async findByIds(ids: string[]): Promise<IRole[]> {
        return Role.find({ _id: { $in: ids } }).populate('permissions').exec();
    }

    async findByName(name: string): Promise<IRole | null> {
        return Role.findOne({ name }).populate('permissions').exec();
    }

    async create(roleData: Partial<IRole>): Promise<IRole> {
        const role = new Role(roleData);
        return role.save();
    }

    async update(id: string, roleData: Partial<IRole>): Promise<IRole | null> {
        return Role.findByIdAndUpdate(id, roleData, { new: true }).populate('permissions').exec();
    }

    async delete(id: string): Promise<IRole | null> {
        return Role.findByIdAndDelete(id).exec();
    }

    async addPermissions(roleId: string, permissionIds: string[]): Promise<IRole | null> {
        return Role.findByIdAndUpdate(
            roleId,
            { $addToSet: { permissions: { $each: permissionIds } } },
            { new: true }
        )
            .populate('permissions')
            .exec();
    }

    async removePermission(roleId: string, permissionId: string): Promise<IRole | null> {
        return Role.findByIdAndUpdate(roleId, { $pull: { permissions: permissionId } }, { new: true })
            .populate('permissions')
            .exec();
    }
}
