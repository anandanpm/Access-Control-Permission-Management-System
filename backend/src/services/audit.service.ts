import { AuditLogRepository } from '../repositories/audit-log.repository';
import { IAuditLog } from '../models/audit-log.model';

export class AuditService {
    private auditLogRepository: AuditLogRepository;

    constructor() {
        this.auditLogRepository = new AuditLogRepository();
    }

    async getAllLogs(limit: number = 100): Promise<IAuditLog[]> {
        return this.auditLogRepository.findAll(limit);
    }

    async getLogsByUser(userId: string, limit: number = 100): Promise<IAuditLog[]> {
        return this.auditLogRepository.findByUserId(userId, limit);
    }

    async getLogsByResource(resource: string, limit: number = 100): Promise<IAuditLog[]> {
        return this.auditLogRepository.findByResource(resource, limit);
    }

    async createLog(logData: Partial<IAuditLog>): Promise<IAuditLog> {
        return this.auditLogRepository.create(logData);
    }
}
