import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { auditService } from '../../services/auditService';
import { AuditLog } from '../../types';

interface AuditState {
    logs: AuditLog[];
    loading: boolean;
    error: string | null;
}

const initialState: AuditState = {
    logs: [],
    loading: false,
    error: null,
};

export const fetchAllLogs = createAsyncThunk(
    'audit/fetchAll',
    async (limit?: number) => {
        const data = await auditService.getAll(limit);
        return data.logs;
    }
);

export const fetchLogsByUser = createAsyncThunk(
    'audit/fetchByUser',
    async ({ userId, limit }: { userId: string; limit?: number }) => {
        const data = await auditService.getByUser(userId, limit);
        return data.logs;
    }
);

export const fetchLogsByResource = createAsyncThunk(
    'audit/fetchByResource',
    async ({ resource, limit }: { resource: string; limit?: number }) => {
        const data = await auditService.getByResource(resource, limit);
        return data.logs;
    }
);

const auditSlice = createSlice({
    name: 'audit',
    initialState,
    reducers: {
        clearError: (state) => {
            state.error = null;
        },
    },
    extraReducers: (builder) => {
        builder
            // Fetch all logs
            .addCase(fetchAllLogs.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(fetchAllLogs.fulfilled, (state, action) => {
                state.loading = false;
                state.logs = action.payload;
            })
            .addCase(fetchAllLogs.rejected, (state, action) => {
                state.loading = false;
                state.error = action.error.message || 'Failed to fetch audit logs';
            })
            // Fetch logs by user
            .addCase(fetchLogsByUser.fulfilled, (state, action) => {
                state.logs = action.payload;
            })
            // Fetch logs by resource
            .addCase(fetchLogsByResource.fulfilled, (state, action) => {
                state.logs = action.payload;
            });
    },
});

export const { clearError } = auditSlice.actions;
export default auditSlice.reducer;
