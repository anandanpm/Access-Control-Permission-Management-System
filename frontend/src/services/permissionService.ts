import api from './api';

export const permissionService = {
    getAll: async () => {
        const response = await api.get('/permissions');
        return response.data;
    },

    getMyPermissions: async () => {
        const response = await api.get('/permissions/my-permissions');
        return response.data;
    },
};
