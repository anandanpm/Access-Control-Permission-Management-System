import React, { useEffect, useState } from 'react';
import Layout from '../../components/Layout/Layout';
import { useAppDispatch, useAppSelector } from '../../store/hooks';
import { fetchUsers, createUser, deleteUser } from '../../store/slices/userSlice';
import { fetchRoles } from '../../store/slices/roleSlice';
import { fetchTeams } from '../../store/slices/teamSlice';
import { userService } from '../../services/userService';
import Loading from '../../components/Common/Loading';

const Users: React.FC = () => {
    const dispatch = useAppDispatch();
    const { users, loading } = useAppSelector((state) => state.users);
    const { roles } = useAppSelector((state) => state.roles);
    const { teams } = useAppSelector((state) => state.teams);

    const [showModal, setShowModal] = useState(false);
    const [formData, setFormData] = useState({
        email: '',
        password: '',
        name: '',
        isAdmin: false,
        teamId: '',
    });

    const [roleModal, setRoleModal] = useState<{ userId: string; userName: string } | null>(null);
    const [roleAssignment, setRoleAssignment] = useState({
        roleId: '',
        startDate: '',
        expirationDate: '',
    });

    useEffect(() => {
        dispatch(fetchUsers());
        dispatch(fetchRoles());
        dispatch(fetchTeams());
    }, [dispatch]);

    const handleCreate = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            await dispatch(createUser(formData)).unwrap();
            setShowModal(false);
            setFormData({ email: '', password: '', name: '', isAdmin: false, teamId: '' });
            dispatch(fetchUsers());
        } catch (err) {
            alert('Failed to create user');
        }
    };

    const handleDelete = async (id: string) => {
        if (window.confirm('Are you sure you want to delete this user?')) {
            try {
                await dispatch(deleteUser(id)).unwrap();
            } catch (err) {
                alert('Failed to delete user');
            }
        }
    };

    const handleAssignRole = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!roleModal) return;

        try {
            await userService.assignRole(
                roleModal.userId,
                roleAssignment.roleId,
                roleAssignment.startDate || undefined,
                roleAssignment.expirationDate || undefined
            );
            alert('Role assigned successfully');
            setRoleModal(null);
            setRoleAssignment({ roleId: '', startDate: '', expirationDate: '' });
            dispatch(fetchUsers());
        } catch (err) {
            alert('Failed to assign role');
        }
    };

    if (loading) return <Loading />;

    return (
        <Layout>
            <div className="flex-between mb-4">
                <h2>User Management</h2>
                <button className="btn btn-primary" onClick={() => setShowModal(true)}>
                    Create User
                </button>
            </div>

            <div className="card">
                <table className="table">
                    <thead>
                        <tr>
                            <th>Name</th>
                            <th>Email</th>
                            <th>Team</th>
                            <th>Admin</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {users.map((user) => (
                            <tr key={user._id}>
                                <td>{user.name}</td>
                                <td>{user.email}</td>
                                <td>{user.teamId ? (user.teamId as any).name : '-'}</td>
                                <td>
                                    {user.isAdmin ? (
                                        <span className="badge badge-success">Yes</span>
                                    ) : (
                                        <span className="badge badge-secondary">No</span>
                                    )}
                                </td>
                                <td>
                                    <button
                                        className="btn btn-sm btn-secondary"
                                        onClick={() => setRoleModal({ userId: user._id, userName: user.name })}
                                    >
                                        Assign Role
                                    </button>
                                    <button
                                        className="btn btn-sm btn-danger"
                                        onClick={() => handleDelete(user._id)}
                                        style={{ marginLeft: '8px' }}
                                    >
                                        Delete
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            {/* Create User Modal */}
            {showModal && (
                <div className="modal-overlay" onClick={() => setShowModal(false)}>
                    <div className="modal" onClick={(e) => e.stopPropagation()}>
                        <h3>Create New User</h3>
                        <form onSubmit={handleCreate}>
                            <div className="form-group">
                                <label className="form-label">Name</label>
                                <input
                                    type="text"
                                    className="form-input"
                                    value={formData.name}
                                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                    required
                                />
                            </div>
                            <div className="form-group">
                                <label className="form-label">Email</label>
                                <input
                                    type="email"
                                    className="form-input"
                                    value={formData.email}
                                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                    required
                                />
                            </div>
                            <div className="form-group">
                                <label className="form-label">Password</label>
                                <input
                                    type="password"
                                    className="form-input"
                                    value={formData.password}
                                    onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                                    required
                                />
                            </div>
                            <div className="form-group">
                                <label className="form-label">Team</label>
                                <select
                                    className="form-select"
                                    value={formData.teamId}
                                    onChange={(e) => setFormData({ ...formData, teamId: e.target.value })}
                                >
                                    <option value="">No Team</option>
                                    {teams.map((team) => (
                                        <option key={team._id} value={team._id}>
                                            {team.name}
                                        </option>
                                    ))}
                                </select>
                            </div>
                            <div className="form-group">
                                <label>
                                    <input
                                        type="checkbox"
                                        className="form-checkbox"
                                        checked={formData.isAdmin}
                                        onChange={(e) => setFormData({ ...formData, isAdmin: e.target.checked })}
                                    />
                                    Is Admin
                                </label>
                            </div>
                            <div className="modal-buttons">
                                <button type="button" className="btn btn-secondary" onClick={() => setShowModal(false)}>
                                    Cancel
                                </button>
                                <button type="submit" className="btn btn-primary">
                                    Create
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}

            {/* Assign Role Modal */}
            {roleModal && (
                <div className="modal-overlay" onClick={() => setRoleModal(null)}>
                    <div className="modal" onClick={(e) => e.stopPropagation()}>
                        <h3>Assign Role to {roleModal.userName}</h3>
                        <form onSubmit={handleAssignRole}>
                            <div className="form-group">
                                <label className="form-label">Role</label>
                                <select
                                    className="form-select"
                                    value={roleAssignment.roleId}
                                    onChange={(e) => setRoleAssignment({ ...roleAssignment, roleId: e.target.value })}
                                    required
                                >
                                    <option value="">Select Role</option>
                                    {roles.map((role) => (
                                        <option key={role._id} value={role._id}>
                                            {role.name}
                                        </option>
                                    ))}
                                </select>
                            </div>
                            <div className="form-group">
                                <label className="form-label">Start Date (Optional)</label>
                                <input
                                    type="datetime-local"
                                    className="form-input"
                                    value={roleAssignment.startDate}
                                    onChange={(e) => setRoleAssignment({ ...roleAssignment, startDate: e.target.value })}
                                />
                            </div>
                            <div className="form-group">
                                <label className="form-label">Expiration Date (Optional)</label>
                                <input
                                    type="datetime-local"
                                    className="form-input"
                                    value={roleAssignment.expirationDate}
                                    onChange={(e) => setRoleAssignment({ ...roleAssignment, expirationDate: e.target.value })}
                                />
                            </div>
                            <div className="modal-buttons">
                                <button type="button" className="btn btn-secondary" onClick={() => setRoleModal(null)}>
                                    Cancel
                                </button>
                                <button type="submit" className="btn btn-primary">
                                    Assign Role
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </Layout>
    );
};

export default Users;
