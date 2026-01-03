import api from './api';
import { Team } from '../types';

export const teamService = {
    getAll: async () => {
        const response = await api.get('/teams');
        return response.data;
    },

    getById: async (id: string) => {
        const response = await api.get(`/teams/${id}`);
        return response.data;
    },

    create: async (teamData: { name: string; description?: string }) => {
        const response = await api.post('/teams', teamData);
        return response.data;
    },

    update: async (id: string, teamData: Partial<Team>) => {
        const response = await api.put(`/teams/${id}`, teamData);
        return response.data;
    },

    delete: async (id: string) => {
        const response = await api.delete(`/teams/${id}`);
        return response.data;
    },
};
