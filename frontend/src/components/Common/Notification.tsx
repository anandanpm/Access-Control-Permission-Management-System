import React from 'react';
import { useNotification } from '../../context/NotificationContext';

const Notification: React.FC = () => {
    const { notifications, removeNotification } = useNotification();

    if (notifications.length === 0) return null;

    return (
        <div className="notification-container">
            {notifications.map((n) => (
                <div key={n.id} className={`notification notification-${n.type}`} onClick={() => removeNotification(n.id)}>
                    <div className="notification-content">
                        {n.type === 'success' && <span className="notification-icon">✓</span>}
                        {n.type === 'error' && <span className="notification-icon">✕</span>}
                        {n.type === 'warning' && <span className="notification-icon">⚠</span>}
                        {n.type === 'info' && <span className="notification-icon">ℹ</span>}
                        <p>{n.message}</p>
                    </div>
                    <button className="notification-close">&times;</button>
                </div>
            ))}
        </div>
    );
};

export default Notification;
