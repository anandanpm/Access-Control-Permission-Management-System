import api from './api';
import { Role } from '../types';

export const roleService = {
    getAll: async () => {
        const response = await api.get('/roles');
        return response.data;
    },

    getById: async (id: string) => {
        const response = await api.get(`/roles/${id}`);
        return response.data;
    },

    create: async (roleData: {
        name: string;
        description?: string;
        permissions?: string[];
    }) => {
        const response = await api.post('/roles', roleData);
        return response.data;
    },

    update: async (id: string, roleData: Partial<Role>) => {
        const response = await api.put(`/roles/${id}`, roleData);
        return response.data;
    },

    delete: async (id: string) => {
        const response = await api.delete(`/roles/${id}`);
        return response.data;
    },

    addPermissions: async (roleId: string, permissionIds: string[]) => {
        const response = await api.post(`/roles/${roleId}/permissions`, { permissionIds });
        return response.data;
    },

    removePermission: async (roleId: string, permissionId: string) => {
        const response = await api.delete(`/roles/${roleId}/permissions/${permissionId}`);
        return response.data;
    },
};
