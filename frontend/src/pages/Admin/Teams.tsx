import React, { useEffect, useState } from 'react';
import Layout from '../../components/Layout/Layout';
import { useAppDispatch, useAppSelector } from '../../store/hooks';
import { fetchTeams, createTeam, deleteTeam } from '../../store/slices/teamSlice';
import Loading from '../../components/Common/Loading';
import { useNotification } from '../../context/NotificationContext';
import ConfirmModal from '../../components/Common/ConfirmModal';

const Teams: React.FC = () => {
    const dispatch = useAppDispatch();
    const { teams, loading } = useAppSelector((state) => state.teams);
    const { showSuccess, showError } = useNotification();

    const [showModal, setShowModal] = useState(false);
    const [deleteConfirm, setDeleteConfirm] = useState<string | null>(null);
    const [formData, setFormData] = useState({
        name: '',
        description: '',
    });

    useEffect(() => {
        dispatch(fetchTeams());
    }, [dispatch]);

    const handleCreate = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            await dispatch(createTeam(formData)).unwrap();
            showSuccess('Team created successfully');
            setShowModal(false);
            setFormData({ name: '', description: '' });
            dispatch(fetchTeams());
        } catch (err: any) {
            showError(err.message || 'Failed to create team');
        }
    };

    const handleDelete = async (id: string) => {
        try {
            await dispatch(deleteTeam(id)).unwrap();
            showSuccess('Team deleted successfully');
            setDeleteConfirm(null);
        } catch (err: any) {
            showError(err.message || 'Failed to delete team');
            setDeleteConfirm(null);
        }
    };

    if (loading) return <Loading />;

    return (
        <Layout>
            <div className="flex-between mb-4">
                <h2>Team Management</h2>
                <button className="btn btn-primary" onClick={() => setShowModal(true)}>
                    Create Team
                </button>
            </div>

            <div className="card">
                <table className="table">
                    <thead>
                        <tr>
                            <th>Name</th>
                            <th>Description</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {teams.map((team) => (
                            <tr key={team._id}>
                                <td>{team.name}</td>
                                <td>{team.description || '-'}</td>
                                <td>
                                    <button
                                        className="btn btn-sm btn-danger"
                                        onClick={() => setDeleteConfirm(team._id)}
                                    >
                                        Delete
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            {/* Create Team Modal */}
            {showModal && (
                <div className="modal-overlay" onClick={() => setShowModal(false)}>
                    <div className="modal" onClick={(e) => e.stopPropagation()}>
                        <h3>Create New Team</h3>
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
                                <label className="form-label">Description</label>
                                <textarea
                                    className="form-textarea"
                                    value={formData.description}
                                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                                />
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
            {/* Delete Confirmation Modal */}
            <ConfirmModal
                isOpen={!!deleteConfirm}
                title="Delete Team"
                message="Are you sure you want to delete this team? Users in this team will no longer have a team assigned."
                onConfirm={() => deleteConfirm && handleDelete(deleteConfirm)}
                onCancel={() => setDeleteConfirm(null)}
                confirmText="Delete"
                isDestructive
            />
        </Layout>
    );
};

export default Teams;
