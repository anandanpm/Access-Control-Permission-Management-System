import React, { useEffect, useState } from 'react';
import Layout from '../../components/Layout/Layout';
import { useAppDispatch, useAppSelector } from '../../store/hooks';
import { fetchRoles, createRole, deleteRole } from '../../store/slices/roleSlice';
import { fetchAllPermissions } from '../../store/slices/permissionSlice';
import { roleService } from '../../services/roleService';
import Loading from '../../components/Common/Loading';

const Roles: React.FC = () => {
    const dispatch = useAppDispatch();
    const { roles, loading } = useAppSelector((state) => state.roles);
    const { permissions } = useAppSelector((state) => state.permissions);

    const [showModal, setShowModal] = useState(false);
    const [formData, setFormData] = useState({
        name: '',
        description: '',
        permissions: [] as string[],
    });

    const [permModal, setPermModal] = useState<{ roleId: string; roleName: string } | null>(null);
    const [selectedPermissions, setSelectedPermissions] = useState<string[]>([]);

    useEffect(() => {
        dispatch(fetchRoles());
        dispatch(fetchAllPermissions());
    }, [dispatch]);

    const handleCreate = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            await dispatch(createRole(formData)).unwrap();
            setShowModal(false);
            setFormData({ name: '', description: '', permissions: [] });
            dispatch(fetchRoles());
        } catch (err) {
            alert('Failed to create role');
        }
    };

    const handleDelete = async (id: string) => {
        if (window.confirm('Are you sure you want to delete this role?')) {
            try {
                await dispatch(deleteRole(id)).unwrap();
            } catch (err) {
                alert('Failed to delete role');
            }
        }
    };

    const handleAddPermissions = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!permModal) return;

        try {
            await roleService.addPermissions(permModal.roleId, selectedPermissions);
            alert('Permissions added successfully');
            setPermModal(null);
            setSelectedPermissions([]);
            dispatch(fetchRoles());
        } catch (err) {
            alert('Failed to add permissions');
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
                                        onClick={() => setPermModal({ roleId: role._id, roleName: role.name })}
                                    >
                                        Manage Permissions
                                    </button>
                                    <button
                                        className="btn btn-sm btn-danger"
                                        onClick={() => handleDelete(role._id)}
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
        </Layout>
    );
};

export default Roles;
