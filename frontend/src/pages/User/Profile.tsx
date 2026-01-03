import React from 'react';
import Layout from '../../components/Layout/Layout';
import { useAppSelector } from '../../store/hooks';

const Profile: React.FC = () => {
    const { user } = useAppSelector((state) => state.auth);

    return (
        <Layout>
            <h2 className="mb-4">My Profile</h2>

            <div className="card">
                <div className="card-header">
                    <h3 className="card-title">Profile Information</h3>
                </div>

                <div className="form-group">
                    <label className="form-label">Name</label>
                    <input type="text" className="form-input" value={user?.name || ''} disabled />
                </div>

                <div className="form-group">
                    <label className="form-label">Email</label>
                    <input type="email" className="form-input" value={user?.email || ''} disabled />
                </div>

                <div className="form-group">
                    <label className="form-label">Team</label>
                    <input
                        type="text"
                        className="form-input"
                        value={user?.teamId ? (user.teamId as any).name : 'No team assigned'}
                        disabled
                    />
                </div>

                <div className="form-group">
                    <label className="form-label">Role</label>
                    <input
                        type="text"
                        className="form-input"
                        value={user?.isAdmin ? 'Administrator' : 'User'}
                        disabled
                    />
                </div>

                <div style={{ marginTop: '24px', padding: '16px', background: 'var(--bg-color)', borderRadius: '6px' }}>
                    <p style={{ fontSize: '14px', color: 'var(--text-secondary)' }}>
                        <strong>Note:</strong> To update your profile information, please contact your administrator.
                    </p>
                </div>
            </div>
        </Layout>
    );
};

export default Profile;
