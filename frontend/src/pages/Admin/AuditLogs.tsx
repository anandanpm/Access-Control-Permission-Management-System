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
                                <td>{log.userId?.name || 'Unknown User'}</td>
                                <td>
                                    <span className="badge badge-info">{log.action}</span>
                                </td>
                                <td>{log.resource}</td>
                                <td style={{ fontSize: '12px', maxWidth: '300px' }}>
                                    {log.resourceId && (
                                        <div className="mb-1">
                                            <strong>Target ID:</strong> {log.resourceId}
                                        </div>
                                    )}
                                    {log.changes && Object.keys(log.changes).length > 0 && (
                                        <div style={{
                                            background: '#f8f9fa',
                                            padding: '8px',
                                            borderRadius: '4px',
                                            border: '1px solid #eee',
                                            overflowX: 'auto',
                                            whiteSpace: 'pre-wrap',
                                            fontFamily: 'monospace'
                                        }}>
                                            {Object.entries(log.changes).map(([key, value]) => (
                                                <div key={key}>
                                                    <span style={{ color: '#0056b3' }}>{key}:</span> {typeof value === 'object' ? JSON.stringify(value) : String(value)}
                                                </div>
                                            ))}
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
