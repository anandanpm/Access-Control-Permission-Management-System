import { Response } from 'express';
import { AuthRequest } from '../middleware/auth.middleware';
import { AuditService } from '../services/audit.service';

const auditService = new AuditService();

export const getAllLogs = async (req: AuthRequest, res: Response): Promise<void> => {
    try {
        const limit = req.query.limit ? parseInt(req.query.limit as string) : 100;
        const logs = await auditService.getAllLogs(limit);
        res.json({ logs });
    } catch (error: any) {
        res.status(500).json({ error: error.message });
    }
};

export const getLogsByUser = async (req: AuthRequest, res: Response): Promise<void> => {
    try {
        const { userId } = req.params;
        const limit = req.query.limit ? parseInt(req.query.limit as string) : 100;
        const logs = await auditService.getLogsByUser(userId, limit);
        res.json({ logs });
    } catch (error: any) {
        res.status(500).json({ error: error.message });
    }
};

export const getLogsByResource = async (req: AuthRequest, res: Response): Promise<void> => {
    try {
        const { resource } = req.params;
        const limit = req.query.limit ? parseInt(req.query.limit as string) : 100;
        const logs = await auditService.getLogsByResource(resource, limit);
        res.json({ logs });
    } catch (error: any) {
        res.status(500).json({ error: error.message });
    }
};
