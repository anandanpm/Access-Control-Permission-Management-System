import { UserPermission, IUserPermission } from '../models/user-permission.model';

export class UserPermissionRepository {
    async findByUserId(userId: string): Promise<IUserPermission[]> {
        return UserPermission.find({ userId }).populate('permissionId').exec();
    }

    async findActiveByUserId(userId: string): Promise<IUserPermission[]> {
        const now = new Date();
        return UserPermission.find({
            userId,
            $and: [
                { $or: [{ startDate: { $lte: now } }, { startDate: null }] },
                { $or: [{ expirationDate: { $gte: now } }, { expirationDate: null }] },
            ],
        })
            .populate('permissionId')
            .exec();
    }

    async findByUserAndPermission(
        userId: string,
        permissionId: string
    ): Promise<IUserPermission | null> {
        return UserPermission.findOne({ userId, permissionId }).populate('permissionId').exec();
    }

    async create(userPermissionData: Partial<IUserPermission>): Promise<IUserPermission> {
        const userPermission = new UserPermission(userPermissionData);
        return userPermission.save();
    }

    async update(
        id: string,
        userPermissionData: Partial<IUserPermission>
    ): Promise<IUserPermission | null> {
        return UserPermission.findByIdAndUpdate(id, userPermissionData, { new: true })
            .populate('permissionId')
            .exec();
    }

    async delete(id: string): Promise<IUserPermission | null> {
        return UserPermission.findByIdAndDelete(id).exec();
    }

    async deleteByUserAndPermission(userId: string, permissionId: string): Promise<any> {
        return UserPermission.deleteOne({ userId, permissionId }).exec();
    }

    async deleteByUserId(userId: string): Promise<any> {
        return UserPermission.deleteMany({ userId }).exec();
    }
}
