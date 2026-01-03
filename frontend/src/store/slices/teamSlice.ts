import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { teamService } from '../../services/teamService';
import { Team } from '../../types';

interface TeamState {
    teams: Team[];
    selectedTeam: Team | null;
    loading: boolean;
    error: string | null;
}

const initialState: TeamState = {
    teams: [],
    selectedTeam: null,
    loading: false,
    error: null,
};

export const fetchTeams = createAsyncThunk('teams/fetchAll', async () => {
    const data = await teamService.getAll();
    return data.teams;
});

export const fetchTeamById = createAsyncThunk('teams/fetchById', async (id: string) => {
    const data = await teamService.getById(id);
    return data.team;
});

export const createTeam = createAsyncThunk(
    'teams/create',
    async (teamData: { name: string; description?: string }) => {
        const data = await teamService.create(teamData);
        return data.team;
    }
);

export const updateTeam = createAsyncThunk(
    'teams/update',
    async ({ id, teamData }: { id: string; teamData: Partial<Team> }) => {
        const data = await teamService.update(id, teamData);
        return data.team;
    }
);

export const deleteTeam = createAsyncThunk('teams/delete', async (id: string) => {
    await teamService.delete(id);
    return id;
});

const teamSlice = createSlice({
    name: 'teams',
    initialState,
    reducers: {
        clearError: (state) => {
            state.error = null;
        },
    },
    extraReducers: (builder) => {
        builder
            // Fetch all teams
            .addCase(fetchTeams.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(fetchTeams.fulfilled, (state, action) => {
                state.loading = false;
                state.teams = action.payload;
            })
            .addCase(fetchTeams.rejected, (state, action) => {
                state.loading = false;
                state.error = action.error.message || 'Failed to fetch teams';
            })
            // Fetch team by ID
            .addCase(fetchTeamById.fulfilled, (state, action) => {
                state.selectedTeam = action.payload;
            })
            // Create team
            .addCase(createTeam.fulfilled, (state, action) => {
                state.teams.push(action.payload);
            })
            // Update team
            .addCase(updateTeam.fulfilled, (state, action) => {
                const index = state.teams.findIndex((t) => t._id === action.payload._id);
                if (index !== -1) {
                    state.teams[index] = action.payload;
                }
            })
            // Delete team
            .addCase(deleteTeam.fulfilled, (state, action) => {
                state.teams = state.teams.filter((t) => t._id !== action.payload);
            });
    },
});

export const { clearError } = teamSlice.actions;
export default teamSlice.reducer;
