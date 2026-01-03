export interface User {
    _id: string;
    email: string;
    name: string;
    isAdmin: boolean;
    teamId?: {
        _id: string;
        name: string;
        description: string;
    };
    createdAt: string;
    updatedAt: string;
}

export interface Team {
    _id: string;
    name: string;
    description: string;
    createdAt: string;
    updatedAt: string;
}

export interface Permission {
    _id: string;
    name: string;
    action: string;
    resource: string;
    scope: 'SELF' | 'TEAM' | 'GLOBAL';
    description: string;
    createdAt: string;
    updatedAt: string;
}

export interface Role {
    _id: string;
    name: string;
    description: string;
    permissions: Permission[];
    createdAt: string;
    updatedAt: string;
}

export interface UserRole {
    _id: string;
    userId: string;
    roleId: string | Role;
    startDate?: string;
    expirationDate?: string;
    createdAt: string;
    updatedAt: string;
}

export interface AuditLog {
    _id: string;
    userId: {
        _id: string;
        name: string;
        email: string;
    };
    action: string;
    resource: string;
    resourceId?: string;
    changes: any;
    ipAddress?: string;
    userAgent?: string;
    createdAt: string;
}

export interface AuthResponse {
    user: User;
    token: string;
}
