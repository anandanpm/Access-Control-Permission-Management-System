import React, { useEffect, useState } from 'react';
import Layout from '../../components/Layout/Layout';
import { useAppDispatch, useAppSelector } from '../../store/hooks';
import { fetchRoles, createRole, deleteRole } from '../../store/slices/roleSlice';
import { fetchAllPermissions } from '../../store/slices/permissionSlice';
import { roleService } from '../../services/roleService';
import Loading from '../../components/Common/Loading';
import { useNotification } from '../../context/NotificationContext';
import ConfirmModal from '../../components/Common/ConfirmModal';

const Roles: React.FC = () => {
    const dispatch = useAppDispatch();
    const { roles, loading } = useAppSelector((state) => state.roles);
    const { permissions } = useAppSelector((state) => state.permissions);
    const { showSuccess, showError } = useNotification();

    const [showModal, setShowModal] = useState(false);
    const [formData, setFormData] = useState({
        name: '',
        description: '',
        permissions: [] as string[],
    });

    const [permModal, setPermModal] = useState<{ roleId: string; roleName: string } | null>(null);
    const [selectedPermissions, setSelectedPermissions] = useState<string[]>([]);
    const [deleteConfirm, setDeleteConfirm] = useState<string | null>(null);

    useEffect(() => {
        dispatch(fetchRoles());
        dispatch(fetchAllPermissions());
    }, [dispatch]);

    const handleCreate = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            await dispatch(createRole(formData)).unwrap();
            showSuccess('Role created successfully');
            setShowModal(false);
            setFormData({ name: '', description: '', permissions: [] });
            dispatch(fetchRoles());
        } catch (err: any) {
            showError(err.message || 'Failed to create role');
        }
    };

    const handleDelete = async (id: string) => {
        try {
            await dispatch(deleteRole(id)).unwrap();
            showSuccess('Role deleted successfully');
            setDeleteConfirm(null);
        } catch (err: any) {
            showError(err.message || 'Failed to delete role');
            setDeleteConfirm(null);
        }
    };

    const handleAddPermissions = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!permModal) return;

        try {
            await roleService.addPermissions(permModal.roleId, selectedPermissions);
            showSuccess('Permissions updated successfully');
            setPermModal(null);
            setSelectedPermissions([]);
            dispatch(fetchRoles());
        } catch (err: any) {
            showError(err.message || 'Failed to add permissions');
        }
    };

    if (loading) return <Loading />;

    return (
        <Layout>
            <div className="flex-between mb-4">
                <h2>Role Management</h2>
                <button className="btn btn-primary" onClick={() => setShowModal(true)}>
                    Create Role
                </button>
            </div>

            <div className="card">
                <table className="table">
                    <thead>
                        <tr>
                            <th>Name</th>
                            <th>Description</th>
                            <th>Permissions</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {roles.map((role) => (
                            <tr key={role._id}>
                                <td>{role.name}</td>
                                <td>{role.description || '-'}</td>
                                <td>
                                    <span className="badge badge-info">{role.permissions.length} permissions</span>
                                </td>
                                <td>
                                    <button
                                        className="btn btn-sm btn-secondary"
                                        onClick={() => {
                                            setPermModal({ roleId: role._id, roleName: role.name });
                                            setSelectedPermissions(role.permissions.map((p: any) => typeof p === 'string' ? p : p._id));
                                        }}
                                    >
                                        Manage Permissions
                                    </button>
                                    <button
                                        className="btn btn-sm btn-danger"
                                        onClick={() => setDeleteConfirm(role._id)}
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

            {/* Create Role Modal */}
            {showModal && (
                <div className="modal-overlay" onClick={() => setShowModal(false)}>
                    <div className="modal" onClick={(e) => e.stopPropagation()}>
                        <h3>Create New Role</h3>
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

            {/* Manage Permissions Modal */}
            {permModal && (
                <div className="modal-overlay" onClick={() => setPermModal(null)}>
                    <div className="modal" onClick={(e) => e.stopPropagation()}>
                        <h3>Manage Permissions for {permModal.roleName}</h3>
                        <form onSubmit={handleAddPermissions}>
                            <div className="form-group">
                                <label className="form-label">Select Permissions</label>
                                <div style={{ maxHeight: '300px', overflowY: 'auto', border: '1px solid var(--border-color)', borderRadius: '6px', padding: '12px' }}>
                                    {permissions.map((perm) => (
                                        <div key={perm._id} style={{ marginBottom: '8px' }}>
                                            <label>
                                                <input
                                                    type="checkbox"
                                                    className="form-checkbox"
                                                    checked={selectedPermissions.includes(perm._id)}
                                                    onChange={(e) => {
                                                        if (e.target.checked) {
                                                            setSelectedPermissions([...selectedPermissions, perm._id]);
                                                        } else {
                                                            setSelectedPermissions(selectedPermissions.filter(id => id !== perm._id));
                                                        }
                                                    }}
                                                />
                                                {perm.name} - {perm.description}
                                            </label>
                                        </div>
                                    ))}
                                </div>
                            </div>
                            <div className="modal-buttons">
                                <button type="button" className="btn btn-secondary" onClick={() => setPermModal(null)}>
                                    Cancel
                                </button>
                                <button type="submit" className="btn btn-primary">
                                    Add Permissions
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
            {/* Delete Confirmation Modal */}
            <ConfirmModal
                isOpen={!!deleteConfirm}
                title="Delete Role"
                message="Are you sure you want to delete this role? This will affect all users assigned to this role."
                onConfirm={() => deleteConfirm && handleDelete(deleteConfirm)}
                onCancel={() => setDeleteConfirm(null)}
                confirmText="Delete"
                isDestructive
            />
        </Layout>
    );
};

export default Roles;
