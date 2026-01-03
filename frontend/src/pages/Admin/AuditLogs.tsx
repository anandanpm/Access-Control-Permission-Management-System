import React, { useEffect } from 'react';
import Layout from '../../components/Layout/Layout';
import { useAppDispatch, useAppSelector } from '../../store/hooks';
import { fetchAllLogs } from '../../store/slices/auditSlice';
import Loading from '../../components/Common/Loading';

const AuditLogs: React.FC = () => {
    const dispatch = useAppDispatch();
    const { logs, loading } = useAppSelector((state) => state.audit);

    useEffect(() => {
        dispatch(fetchAllLogs(100));
    }, [dispatch]);

    const formatDate = (dateString: string) => {
        return new Date(dateString).toLocaleString();
    };

    if (loading) return <Loading />;

    return (
        <Layout>
            <h2 className="mb-4">Audit Logs</h2>

            <div className="card">
                <p className="text-secondary mb-4">
                    Showing last {logs.length} audit log entries (immutable records)
                </p>
                <table className="table">
                    <thead>
                        <tr>
                            <th>Timestamp</th>
                            <th>User</th>
                            <th>Action</th>
                            <th>Resource</th>
                            <th>Details</th>
                        </tr>
                    </thead>
                    <tbody>
                        {logs.map((log) => (
                            <tr key={log._id}>
                                <td style={{ fontSize: '13px' }}>{formatDate(log.createdAt)}</td>
                                <td>{log.userId.name}</td>
                                <td>
                                    <span className="badge badge-info">{log.action}</span>
                                </td>
                                <td>{log.resource}</td>
                                <td style={{ fontSize: '13px', maxWidth: '200px' }}>
                                    {log.resourceId && <div>ID: {log.resourceId}</div>}
                                    {Object.keys(log.changes).length > 0 && (
                                        <div style={{ color: 'var(--text-secondary)' }}>
                                            {JSON.stringify(log.changes).substring(0, 100)}...
                                        </div>
                                    )}
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </Layout>
    );
};

export default AuditLogs;
