import { Response } from 'express';
import { AuthRequest } from '../middleware/auth.middleware';
import { TeamService } from '../services/team.service';
import { body, validationResult } from 'express-validator';

const teamService = new TeamService();

export const getAllTeams = async (_req: AuthRequest, res: Response): Promise<void> => {
    try {
        const teams = await teamService.getAllTeams();
        res.json({ teams });
    } catch (error: any) {
        res.status(500).json({ error: error.message });
    }
};

export const getTeamById = async (req: AuthRequest, res: Response): Promise<void> => {
    try {
        const { id } = req.params;
        const team = await teamService.getTeamById(id);

        if (!team) {
            res.status(404).json({ error: 'Team not found' });
            return;
        }

        res.json({ team });
    } catch (error: any) {
        res.status(500).json({ error: error.message });
    }
};

export const createTeam = [
    body('name').trim().isLength({ min: 1 }),
    body('description').optional().trim(),
    async (req: AuthRequest, res: Response): Promise<void> => {
        try {
            const errors = validationResult(req);
            if (!errors.isEmpty()) {
                res.status(400).json({ errors: errors.array() });
                return;
            }

            const { name, description } = req.body;
            const createdBy = req.user?.userId!;

            const team = await teamService.createTeam({ name, description }, createdBy);

            res.status(201).json({ team });
        } catch (error: any) {
            res.status(400).json({ error: error.message });
        }
    },
];

export const updateTeam = [
    body('name').optional().trim().isLength({ min: 1 }),
    body('description').optional().trim(),
    async (req: AuthRequest, res: Response): Promise<void> => {
        try {
            const errors = validationResult(req);
            if (!errors.isEmpty()) {
                res.status(400).json({ errors: errors.array() });
                return;
            }

            const { id } = req.params;
            const updatedBy = req.user?.userId!;

            const team = await teamService.updateTeam(id, req.body, updatedBy);

            if (!team) {
                res.status(404).json({ error: 'Team not found' });
                return;
            }

            res.json({ team });
        } catch (error: any) {
            res.status(400).json({ error: error.message });
        }
    },
];

export const deleteTeam = async (req: AuthRequest, res: Response): Promise<void> => {
    try {
        const { id } = req.params;
        const deletedBy = req.user?.userId!;

        const success = await teamService.deleteTeam(id, deletedBy);

        if (!success) {
            res.status(404).json({ error: 'Team not found' });
            return;
        }

        res.json({ message: 'Team deleted successfully' });
    } catch (error: any) {
        res.status(500).json({ error: error.message });
    }
};
