import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { roleService } from '../../services/roleService';
import { Role } from '../../types';

interface RoleState {
    roles: Role[];
    selectedRole: Role | null;
    loading: boolean;
    error: string | null;
}

const initialState: RoleState = {
    roles: [],
    selectedRole: null,
    loading: false,
    error: null,
};

export const fetchRoles = createAsyncThunk('roles/fetchAll', async () => {
    const data = await roleService.getAll();
    return data.roles;
});

export const fetchRoleById = createAsyncThunk('roles/fetchById', async (id: string) => {
    const data = await roleService.getById(id);
    return data.role;
});

export const createRole = createAsyncThunk(
    'roles/create',
    async (roleData: { name: string; description?: string; permissions?: string[] }) => {
        const data = await roleService.create(roleData);
        return data.role;
    }
);

export const updateRole = createAsyncThunk(
    'roles/update',
    async ({ id, roleData }: { id: string; roleData: Partial<Role> }) => {
        const data = await roleService.update(id, roleData);
        return data.role;
    }
);

export const deleteRole = createAsyncThunk('roles/delete', async (id: string) => {
    await roleService.delete(id);
    return id;
});

const roleSlice = createSlice({
    name: 'roles',
    initialState,
    reducers: {
        clearError: (state) => {
            state.error = null;
        },
    },
    extraReducers: (builder) => {
        builder
            // Fetch all roles
            .addCase(fetchRoles.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(fetchRoles.fulfilled, (state, action) => {
                state.loading = false;
                state.roles = action.payload;
            })
            .addCase(fetchRoles.rejected, (state, action) => {
                state.loading = false;
                state.error = action.error.message || 'Failed to fetch roles';
            })
            // Fetch role by ID
            .addCase(fetchRoleById.fulfilled, (state, action) => {
                state.selectedRole = action.payload;
            })
            // Create role
            .addCase(createRole.fulfilled, (state, action) => {
                state.roles.push(action.payload);
            })
            // Update role
            .addCase(updateRole.fulfilled, (state, action) => {
                const index = state.roles.findIndex((r) => r._id === action.payload._id);
                if (index !== -1) {
                    state.roles[index] = action.payload;
                }
            })
            // Delete role
            .addCase(deleteRole.fulfilled, (state, action) => {
                state.roles = state.roles.filter((r) => r._id !== action.payload);
            });
    },
});

export const { clearError } = roleSlice.actions;
export default roleSlice.reducer;
