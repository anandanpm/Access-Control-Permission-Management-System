import { Routes, Route, Navigate } from 'react-router-dom';
import { useAppSelector } from './store/hooks';
import Login from './pages/Login';
import AdminDashboard from './pages/Admin/Dashboard';
import UserDashboard from './pages/User/Dashboard';
import Users from './pages/Admin/Users';
import Roles from './pages/Admin/Roles';
import Teams from './pages/Admin/Teams';
import AuditLogs from './pages/Admin/AuditLogs';
import Profile from './pages/User/Profile';
import PrivateRoute from './components/Common/PrivateRoute';

function App() {
    const { isAuthenticated } = useAppSelector((state) => state.auth);

    return (
        <Routes>
            <Route
                path="/login"
                element={isAuthenticated ? <Navigate to="/" /> : <Login />}
            />

            {/* Admin Routes */}
            <Route
                path="/admin"
                element={
                    <PrivateRoute adminOnly>
                        <AdminDashboard />
                    </PrivateRoute>
                }
            />
            <Route
                path="/admin/users"
                element={
                    <PrivateRoute adminOnly>
                        <Users />
                    </PrivateRoute>
                }
            />
            <Route
                path="/admin/roles"
                element={
                    <PrivateRoute adminOnly>
                        <Roles />
                    </PrivateRoute>
                }
            />
            <Route
                path="/admin/teams"
                element={
                    <PrivateRoute adminOnly>
                        <Teams />
                    </PrivateRoute>
                }
            />
            <Route
                path="/admin/audit"
                element={
                    <PrivateRoute adminOnly>
                        <AuditLogs />
                    </PrivateRoute>
                }
            />

            {/* User Routes */}
            <Route
                path="/"
                element={
                    <PrivateRoute>
                        <UserDashboard />
                    </PrivateRoute>
                }
            />
            <Route
                path="/profile"
                element={
                    <PrivateRoute>
                        <Profile />
                    </PrivateRoute>
                }
            />

            {/* Fallback */}
            <Route path="*" element={<Navigate to="/" />} />
        </Routes>
    );
}

export default App;
