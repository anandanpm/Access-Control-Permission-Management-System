import React, { ReactNode } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAppSelector, useAppDispatch } from '../../store/hooks';
import { logout } from '../../store/slices/authSlice';
import './Layout.css';

interface LayoutProps {
    children: ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
    const { user } = useAppSelector((state) => state.auth);
    const dispatch = useAppDispatch();
    const navigate = useNavigate();

    const handleLogout = () => {
        dispatch(logout());
        navigate('/login');
    };

    return (
        <div className="layout">
            <header className="header">
                <div className="container flex-between">
                    <div className="header-brand">
                        <h1>Access Control System</h1>
                    </div>
                    <nav className="nav">
                        {user?.isAdmin ? (
                            <>
                                <Link to="/admin" className="nav-link">Dashboard</Link>
                                <Link to="/admin/users" className="nav-link">Users</Link>
                                <Link to="/admin/roles" className="nav-link">Roles</Link>
                                <Link to="/admin/teams" className="nav-link">Teams</Link>
                                <Link to="/admin/audit" className="nav-link">Audit Logs</Link>
                            </>
                        ) : (
                            <>
                                <Link to="/" className="nav-link">Dashboard</Link>
                                <Link to="/profile" className="nav-link">Profile</Link>
                            </>
                        )}
                    </nav>
                    <div className="header-user">
                        <span className="user-name">{user?.name}</span>
                        {user?.isAdmin && <span className="badge badge-info">Admin</span>}
                        <button onClick={handleLogout} className="btn btn-sm btn-danger">
                            Logout
                        </button>
                    </div>
                </div>
            </header>
            <main className="main">
                <div className="container">{children}</div>
            </main>
        </div>
    );
};

export default Layout;
