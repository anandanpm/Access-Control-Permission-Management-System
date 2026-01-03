import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { userService } from '../../services/userService';
import { User } from '../../types';

interface UserState {
    users: User[];
    selectedUser: User | null;
    loading: boolean;
    error: string | null;
}

const initialState: UserState = {
    users: [],
    selectedUser: null,
    loading: false,
    error: null,
};

export const fetchUsers = createAsyncThunk('users/fetchAll', async () => {
    const data = await userService.getAll();
    return data.users;
});

export const fetchUserById = createAsyncThunk('users/fetchById', async (id: string) => {
    const data = await userService.getById(id);
    return data.user;
});

export const createUser = createAsyncThunk(
    'users/create',
    async (userData: {
        email: string;
        password: string;
        name: string;
        isAdmin?: boolean;
        teamId?: string;
    }) => {
        const data = await userService.create(userData);
        return data.user;
    }
);

export const updateUser = createAsyncThunk(
    'users/update',
    async ({ id, userData }: { id: string; userData: Partial<User> }) => {
        const data = await userService.update(id, userData);
        return data.user;
    }
);

export const deleteUser = createAsyncThunk('users/delete', async (id: string) => {
    await userService.delete(id);
    return id;
});

const userSlice = createSlice({
    name: 'users',
    initialState,
    reducers: {
        clearError: (state) => {
            state.error = null;
        },
    },
    extraReducers: (builder) => {
        builder
            // Fetch all users
            .addCase(fetchUsers.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(fetchUsers.fulfilled, (state, action) => {
                state.loading = false;
                state.users = action.payload;
            })
            .addCase(fetchUsers.rejected, (state, action) => {
                state.loading = false;
                state.error = action.error.message || 'Failed to fetch users';
            })
            // Fetch user by ID
            .addCase(fetchUserById.fulfilled, (state, action) => {
                state.selectedUser = action.payload;
            })
            // Create user
            .addCase(createUser.fulfilled, (state, action) => {
                state.users.push(action.payload);
            })
            // Update user
            .addCase(updateUser.fulfilled, (state, action) => {
                const index = state.users.findIndex((u) => u._id === action.payload._id);
                if (index !== -1) {
                    state.users[index] = action.payload;
                }
            })
            // Delete user
            .addCase(deleteUser.fulfilled, (state, action) => {
                state.users = state.users.filter((u) => u._id !== action.payload);
            });
    },
});

export const { clearError } = userSlice.actions;
export default userSlice.reducer;
