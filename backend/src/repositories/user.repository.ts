import { User, IUser } from '../models/user.model';


export class UserRepository {
    async findAll(): Promise<IUser[]> {
        return User.find().populate('teamId').exec();
    }

    async findById(id: string): Promise<IUser | null> {
        return User.findById(id).populate('teamId').exec();
    }

    async findByEmail(email: string): Promise<IUser | null> {
        return User.findOne({ email }).exec();
    }

    async findByTeam(teamId: string): Promise<IUser[]> {
        return User.find({ teamId }).populate('teamId').exec();
    }

    async create(userData: Partial<IUser>): Promise<IUser> {
        const user = new User(userData);
        await user.save();
        return user.populate('teamId');
    }

    async update(id: string, userData: Partial<IUser>): Promise<IUser | null> {
        return User.findByIdAndUpdate(id, userData, { new: true }).populate('teamId').exec();
    }

    async delete(id: string): Promise<IUser | null> {
        return User.findByIdAndDelete(id).exec();
    }

    async assignTeam(userId: string, teamId: string | null): Promise<IUser | null> {
        return User.findByIdAndUpdate(userId, { teamId }, { new: true }).populate('teamId').exec();
    }
}
