import mongoose from 'mongoose';
import { TeamRepository } from '../repositories/team.repository';
import { AuditLogRepository } from '../repositories/audit-log.repository';
import { ITeam } from '../models/team.model';

export class TeamService {
    private teamRepository: TeamRepository;
    private auditLogRepository: AuditLogRepository;

    constructor() {
        this.teamRepository = new TeamRepository();
        this.auditLogRepository = new AuditLogRepository();
    }

    async getAllTeams(): Promise<ITeam[]> {
        return this.teamRepository.findAll();
    }

    async getTeamById(id: string): Promise<ITeam | null> {
        return this.teamRepository.findById(id);
    }

    async createTeam(
        teamData: { name: string; description?: string },
        createdBy: string
    ): Promise<ITeam> {
        const existing = await this.teamRepository.findByName(teamData.name);
        if (existing) {
            throw new Error('Team with this name already exists');
        }

        const team = await this.teamRepository.create(teamData);

        await this.auditLogRepository.create({
            userId: new mongoose.Types.ObjectId(createdBy),
            action: 'CREATE',
            resource: 'TEAM',
            resourceId: team._id.toString(),
            changes: teamData,
        });

        return team;
    }

    async updateTeam(
        id: string,
        teamData: Partial<ITeam>,
        updatedBy: string
    ): Promise<ITeam | null> {
        const team = await this.teamRepository.update(id, teamData);

        if (team) {
            await this.auditLogRepository.create({
                userId: new mongoose.Types.ObjectId(updatedBy),
                action: 'UPDATE',
                resource: 'TEAM',
                resourceId: id,
                changes: teamData,
            });
        }

        return team;
    }

    async deleteTeam(id: string, deletedBy: string): Promise<boolean> {
        const team = await this.teamRepository.delete(id);

        if (team) {
            await this.auditLogRepository.create({
                userId: new mongoose.Types.ObjectId(deletedBy),
                action: 'DELETE',
                resource: 'TEAM',
                resourceId: id,
                changes: { deletedTeam: team.name },
            });
            return true;
        }

        return false;
    }
}
