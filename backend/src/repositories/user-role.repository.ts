import { UserRole, IUserRole } from '../models/user-role.model';

export class UserRoleRepository {
    async findByUserId(userId: string): Promise<IUserRole[]> {
        return UserRole.find({ userId }).populate('roleId').exec();
    }

    async findActiveByUserId(userId: string): Promise<IUserRole[]> {
        const now = new Date();
        return UserRole.find({
            userId,
            $and: [
                { $or: [{ startDate: { $lte: now } }, { startDate: null }] },
                { $or: [{ expirationDate: { $gte: now } }, { expirationDate: null }] },
            ],
        })
            .populate({
                path: 'roleId',
                populate: {
                    path: 'permissions',
                    model: 'Permission'
                }
            })
            .exec();
    }

    async findByUserAndRole(userId: string, roleId: string): Promise<IUserRole | null> {
        return UserRole.findOne({ userId, roleId }).populate('roleId').exec();
    }

    async create(userRoleData: Partial<IUserRole>): Promise<IUserRole> {
        const userRole = new UserRole(userRoleData);
        return userRole.save();
    }

    async update(id: string, userRoleData: Partial<IUserRole>): Promise<IUserRole | null> {
        return UserRole.findByIdAndUpdate(id, userRoleData, { new: true })
            .populate('roleId')
            .exec();
    }

    async delete(id: string): Promise<IUserRole | null> {
        return UserRole.findByIdAndDelete(id).exec();
    }

    async deleteByUserAndRole(userId: string, roleId: string): Promise<any> {
        return UserRole.deleteOne({ userId, roleId }).exec();
    }

    async deleteByUserId(userId: string): Promise<any> {
        return UserRole.deleteMany({ userId }).exec();
    }
}
