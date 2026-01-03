export enum PermissionScope {
    SELF = 'SELF',
    TEAM = 'TEAM',
    GLOBAL = 'GLOBAL',
}

export enum PermissionAction {
    VIEW = 'VIEW',
    CREATE = 'CREATE',
    EDIT = 'EDIT',
    DELETE = 'DELETE',
}

export enum PermissionResource {
    USERS = 'USERS',
    ROLES = 'ROLES',
    TEAMS = 'TEAMS',
    PERMISSIONS = 'PERMISSIONS',
    AUDIT_LOGS = 'AUDIT_LOGS',
}
