import React from 'react';
import Layout from '../../components/Layout/Layout';
import { useAppSelector } from '../../store/hooks';

const Dashboard: React.FC = () => {
    const { user } = useAppSelector((state) => state.auth);

    return (
        <Layout>
            <h2 className="mb-4">Admin Dashboard</h2>

            <div className="card">
                <h3 className="card-title">Welcome, {user?.name}!</h3>
                <p>You are logged in as an administrator.</p>

                <div style={{ marginTop: '24px' }}>
                    <h4 style={{ marginBottom: '12px' }}>Quick Links</h4>
                    <div className="flex flex-gap" style={{ flexWrap: 'wrap' }}>
                        <a href="/admin/users" className="btn btn-primary">Manage Users</a>
                        <a href="/admin/roles" className="btn btn-primary">Manage Roles</a>
                        <a href="/admin/teams" className="btn btn-primary">Manage Teams</a>
                        <a href="/admin/audit" className="btn btn-secondary">View Audit Logs</a>
                    </div>
                </div>

                <div style={{ marginTop: '24px', padding: '16px', background: 'var(--bg-color)', borderRadius: '6px' }}>
                    <h4>System Information</h4>
                    <p><strong>Role:</strong> Administrator</p>
                    <p><strong>Email:</strong> {user?.email}</p>
                    <p><strong>Team:</strong> {user?.teamId ? (user.teamId as any).name : 'No team assigned'}</p>
                </div>
            </div>
        </Layout>
    );
};

export default Dashboard;
