import api from './api';
import { User } from '../types';

export const userService = {
    getAll: async () => {
        const response = await api.get('/users');
        return response.data;
    },

    getById: async (id: string) => {
        const response = await api.get(`/users/${id}`);
        return response.data;
    },

    create: async (userData: {
        email: string;
        password: string;
        name: string;
        isAdmin?: boolean;
        teamId?: string;
    }) => {
        const response = await api.post('/users', userData);
        return response.data;
    },

    update: async (id: string, userData: Partial<User>) => {
        const response = await api.put(`/users/${id}`, userData);
        return response.data;
    },

    delete: async (id: string) => {
        const response = await api.delete(`/users/${id}`);
        return response.data;
    },

    assignRole: async (
        userId: string,
        roleId: string,
        startDate?: string,
        expirationDate?: string
    ) => {
        const response = await api.post(`/users/${userId}/roles`, {
            roleId,
            startDate,
            expirationDate,
        });
        return response.data;
    },

    removeRole: async (userId: string, roleId: string) => {
        const response = await api.delete(`/users/${userId}/roles/${roleId}`);
        return response.data;
    },

    assignTeam: async (userId: string, teamId: string) => {
        const response = await api.put(`/users/${userId}/team`, { teamId });
        return response.data;
    },

    assignPermission: async (
        userId: string,
        permissionId: string,
        startDate?: string,
        expirationDate?: string
    ) => {
        const response = await api.post(`/users/${userId}/permissions`, {
            permissionId,
            startDate,
            expirationDate,
        });
        return response.data;
    },

    removePermission: async (userId: string, permissionId: string) => {
        const response = await api.delete(`/users/${userId}/permissions/${permissionId}`);
        return response.data;
    },
};
