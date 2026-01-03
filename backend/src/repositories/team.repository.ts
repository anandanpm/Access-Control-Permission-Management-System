import { Team, ITeam } from '../models/team.model';

export class TeamRepository {
    async findAll(): Promise<ITeam[]> {
        return Team.find().exec();
    }

    async findById(id: string): Promise<ITeam | null> {
        return Team.findById(id).exec();
    }

    async findByName(name: string): Promise<ITeam | null> {
        return Team.findOne({ name }).exec();
    }

    async create(teamData: Partial<ITeam>): Promise<ITeam> {
        const team = new Team(teamData);
        return team.save();
    }

    async update(id: string, teamData: Partial<ITeam>): Promise<ITeam | null> {
        return Team.findByIdAndUpdate(id, teamData, { new: true }).exec();
    }

    async delete(id: string): Promise<ITeam | null> {
        return Team.findByIdAndDelete(id).exec();
    }
}
