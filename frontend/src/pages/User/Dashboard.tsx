import React, { useEffect } from 'react';
import Layout from '../../components/Layout/Layout';
import { useAppSelector, useAppDispatch } from '../../store/hooks';
import { fetchMyPermissions } from '../../store/slices/permissionSlice';

const Dashboard: React.FC = () => {
    const { user } = useAppSelector((state) => state.auth);
    const { myPermissions } = useAppSelector((state) => state.permissions);
    const dispatch = useAppDispatch();

    useEffect(() => {
        dispatch(fetchMyPermissions());
    }, [dispatch]);

    return (
        <Layout>
            <h2 className="mb-4">User Dashboard</h2>

            <div className="card">
                <h3 className="card-title">Welcome, {user?.name}!</h3>
                <p>You are logged in as a regular user.</p>

                <div style={{ marginTop: '24px', padding: '16px', background: 'var(--bg-color)', borderRadius: '6px' }}>
                    <h4>Your Information</h4>
                    <p><strong>Email:</strong> {user?.email}</p>
                    <p><strong>Team:</strong> {user?.teamId ? (user.teamId as any).name : 'No team assigned'}</p>
                    <p><strong>Admin:</strong> {user?.isAdmin ? 'Yes' : 'No'}</p>
                </div>

                <div style={{ marginTop: '24px' }}>
                    <h4 style={{ marginBottom: '12px' }}>Your Permissions</h4>
                    {myPermissions.length === 0 ? (
                        <p className="text-secondary">You have no permissions assigned yet. Contact your administrator.</p>
                    ) : (
                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))', gap: '12px' }}>
                            {myPermissions.map((perm) => (
                                <div
                                    key={perm._id}
                                    style={{
                                        padding: '12px',
                                        border: '1px solid var(--border-color)',
                                        borderRadius: '6px',
                                        background: 'var(--card-bg)',
                                    }}
                                >
                                    <div style={{ fontWeight: '600', marginBottom: '4px' }}>{perm.name}</div>
                                    <div style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>
                                        {perm.description}
                                    </div>
                                    <div style={{ marginTop: '8px' }}>
                                        <span className="badge badge-info">{perm.scope}</span>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>

                <div style={{ marginTop: '24px' }}>
                    <h4 style={{ marginBottom: '12px' }}>Access Control Features</h4>
                    <p>This system demonstrates:</p>
                    <ul style={{ marginLeft: '20px', lineHeight: '1.8' }}>
                        <li>Role-based access control (RBAC)</li>
                        <li>Permission scoping (SELF, TEAM, GLOBAL)</li>
                        <li>Time-based access (start date, expiration)</li>
                        <li>Comprehensive audit logging</li>
                    </ul>
                </div>
            </div>
        </Layout>
    );
};

export default Dashboard;
