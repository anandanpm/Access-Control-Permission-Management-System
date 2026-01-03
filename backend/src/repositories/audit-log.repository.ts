import { AuditLog, IAuditLog } from '../models/audit-log.model';

export class AuditLogRepository {
    async findAll(limit: number = 100): Promise<IAuditLog[]> {
        return AuditLog.find().sort({ createdAt: -1 }).limit(limit).populate('userId').exec();
    }

    async findByUserId(userId: string, limit: number = 100): Promise<IAuditLog[]> {
        return AuditLog.find({ userId }).sort({ createdAt: -1 }).limit(limit).populate('userId').exec();
    }

    async findByResource(resource: string, limit: number = 100): Promise<IAuditLog[]> {
        return AuditLog.find({ resource }).sort({ createdAt: -1 }).limit(limit).populate('userId').exec();
    }

    async create(logData: Partial<IAuditLog>): Promise<IAuditLog> {
        const log = new AuditLog(logData);
        return log.save();
    }

    // Audit logs are immutable - no update or delete methods
}
