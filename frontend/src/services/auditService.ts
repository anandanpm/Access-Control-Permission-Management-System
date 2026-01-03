import api from './api';

export const auditService = {
    getAll: async (limit?: number) => {
        const response = await api.get('/audit', { params: { limit } });
        return response.data;
    },

    getByUser: async (userId: string, limit?: number) => {
        const response = await api.get(`/audit/user/${userId}`, { params: { limit } });
        return response.data;
    },

    getByResource: async (resource: string, limit?: number) => {
        const response = await api.get(`/audit/resource/${resource}`, { params: { limit } });
        return response.data;
    },
};
