import { configureStore } from '@reduxjs/toolkit';
import authReducer from './slices/authSlice';
import userReducer from './slices/userSlice';
import roleReducer from './slices/roleSlice';
import teamReducer from './slices/teamSlice';
import auditReducer from './slices/auditSlice';
import permissionReducer from './slices/permissionSlice';

export const store = configureStore({
    reducer: {
        auth: authReducer,
        users: userReducer,
        roles: roleReducer,
        teams: teamReducer,
        audit: auditReducer,
        permissions: permissionReducer,
    },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
