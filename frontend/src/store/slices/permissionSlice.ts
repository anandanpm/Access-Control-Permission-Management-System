import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { permissionService } from '../../services/permissionService';
import { Permission } from '../../types';

interface PermissionState {
    permissions: Permission[];
    myPermissions: Permission[];
    loading: boolean;
    error: string | null;
}

const initialState: PermissionState = {
    permissions: [],
    myPermissions: [],
    loading: false,
    error: null,
};

export const fetchAllPermissions = createAsyncThunk('permissions/fetchAll', async () => {
    const data = await permissionService.getAll();
    return data.permissions;
});

export const fetchMyPermissions = createAsyncThunk('permissions/fetchMy', async () => {
    const data = await permissionService.getMyPermissions();
    return data.permissions;
});

const permissionSlice = createSlice({
    name: 'permissions',
    initialState,
    reducers: {
        clearError: (state) => {
            state.error = null;
        },
    },
    extraReducers: (builder) => {
        builder
            // Fetch all permissions
            .addCase(fetchAllPermissions.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(fetchAllPermissions.fulfilled, (state, action) => {
                state.loading = false;
                state.permissions = action.payload;
            })
            .addCase(fetchAllPermissions.rejected, (state, action) => {
                state.loading = false;
                state.error = action.error.message || 'Failed to fetch permissions';
            })
            // Fetch my permissions
            .addCase(fetchMyPermissions.fulfilled, (state, action) => {
                state.myPermissions = action.payload;
            });
    },
});

export const { clearError } = permissionSlice.actions;
export default permissionSlice.reducer;
