import dotenv from 'dotenv';
dotenv.config();

import mongoose from 'mongoose';
import connectDB from '../config/database';
import { Permission } from '../models/permission.model';
import { User } from '../models/user.model';
import { Role } from '../models/role.model';
import { Team } from '../models/team.model';
import { PermissionAction, PermissionResource, PermissionScope } from '../types/enums';
import { hashPassword } from './password.util';

const seedPermissions = async () => {
    const permissions = [
        // User permissions
        {
            name: 'view_users_self',
            action: PermissionAction.VIEW,
            resource: PermissionResource.USERS,
            scope: PermissionScope.SELF,
            description: 'View own user profile',
        },
        {
            name: 'view_users_team',
            action: PermissionAction.VIEW,
            resource: PermissionResource.USERS,
            scope: PermissionScope.TEAM,
            description: 'View users in own team',
        },
        {
            name: 'view_users_global',
            action: PermissionAction.VIEW,
            resource: PermissionResource.USERS,
            scope: PermissionScope.GLOBAL,
            description: 'View all users',
        },
        {
            name: 'create_users',
            action: PermissionAction.CREATE,
            resource: PermissionResource.USERS,
            scope: PermissionScope.GLOBAL,
            description: 'Create new users',
        },
        {
            name: 'edit_users_self',
            action: PermissionAction.EDIT,
            resource: PermissionResource.USERS,
            scope: PermissionScope.SELF,
            description: 'Edit own user profile',
        },
        {
            name: 'edit_users_team',
            action: PermissionAction.EDIT,
            resource: PermissionResource.USERS,
            scope: PermissionScope.TEAM,
            description: 'Edit users in own team',
        },
        {
            name: 'edit_users_global',
            action: PermissionAction.EDIT,
            resource: PermissionResource.USERS,
            scope: PermissionScope.GLOBAL,
            description: 'Edit all users',
        },
        {
            name: 'delete_users',
            action: PermissionAction.DELETE,
            resource: PermissionResource.USERS,
            scope: PermissionScope.GLOBAL,
            description: 'Delete users',
        },

        // Role permissions
        {
            name: 'view_roles',
            action: PermissionAction.VIEW,
            resource: PermissionResource.ROLES,
            scope: PermissionScope.GLOBAL,
            description: 'View roles',
        },
        {
            name: 'create_roles',
            action: PermissionAction.CREATE,
            resource: PermissionResource.ROLES,
            scope: PermissionScope.GLOBAL,
            description: 'Create roles',
        },
        {
            name: 'edit_roles',
            action: PermissionAction.EDIT,
            resource: PermissionResource.ROLES,
            scope: PermissionScope.GLOBAL,
            description: 'Edit roles',
        },
        {
            name: 'delete_roles',
            action: PermissionAction.DELETE,
            resource: PermissionResource.ROLES,
            scope: PermissionScope.GLOBAL,
            description: 'Delete roles',
        },

        // Team permissions
        {
            name: 'view_teams',
            action: PermissionAction.VIEW,
            resource: PermissionResource.TEAMS,
            scope: PermissionScope.GLOBAL,
            description: 'View teams',
        },
        {
            name: 'create_teams',
            action: PermissionAction.CREATE,
            resource: PermissionResource.TEAMS,
            scope: PermissionScope.GLOBAL,
            description: 'Create teams',
        },
        {
            name: 'edit_teams',
            action: PermissionAction.EDIT,
            resource: PermissionResource.TEAMS,
            scope: PermissionScope.GLOBAL,
            description: 'Edit teams',
        },
        {
            name: 'delete_teams',
            action: PermissionAction.DELETE,
            resource: PermissionResource.TEAMS,
            scope: PermissionScope.GLOBAL,
            description: 'Delete teams',
        },

        // Audit log permissions
        {
            name: 'view_audit_logs',
            action: PermissionAction.VIEW,
            resource: PermissionResource.AUDIT_LOGS,
            scope: PermissionScope.GLOBAL,
            description: 'View audit logs',
        },
    ];

    for (const permData of permissions) {
        const existing = await Permission.findOne({ name: permData.name });
        if (!existing) {
            await Permission.create(permData);
            console.log(`✅ Created permission: ${permData.name}`);
        }
    }
};

import { UserRole } from '../models/user-role.model';

const seedDefaultData = async () => {
    // Create default team
    let defaultTeam = await Team.findOne({ name: 'Engineering' });
    if (!defaultTeam) {
        defaultTeam = await Team.create({
            name: 'Engineering',
            description: 'Engineering team',
        });
        console.log('✅ Created default team: Engineering');
    }

    // Create admin user
    const adminEmail = 'admin@example.com';
    let adminUser = await User.findOne({ email: adminEmail });
    if (!adminUser) {
        const hashedPassword = await hashPassword('admin123');
        adminUser = await User.create({
            email: adminEmail,
            password: hashedPassword,
            name: 'Admin User',
            isAdmin: true,
        });
        console.log('✅ Created admin user');
    }

    // Create regular user
    const userEmail = 'user@example.com';
    let regularUser = await User.findOne({ email: userEmail });
    if (!regularUser) {
        const hashedPassword = await hashPassword('user123');
        regularUser = await User.create({
            email: userEmail,
            password: hashedPassword,
            name: 'Regular User',
            isAdmin: false,
            teamId: defaultTeam._id,
        });
        console.log('✅ Created regular user');
    }

    // Create Super Admin role with ALL permissions
    const allPermissions = await Permission.find({});
    let superAdminRole = await Role.findOne({ name: 'Super Admin' });
    if (!superAdminRole) {
        superAdminRole = await Role.create({
            name: 'Super Admin',
            description: 'Full access to all system features',
            permissions: allPermissions.map(p => p._id),
        });
        console.log('✅ Created Super Admin role');
    }

    // Assign Super Admin role to admin user
    const existingAdminRole = await UserRole.findOne({ userId: adminUser._id, roleId: superAdminRole._id });
    if (!existingAdminRole) {
        await UserRole.create({
            userId: adminUser._id,
            roleId: superAdminRole._id,
        });
        console.log('✅ Assigned Super Admin role to admin user');
    }

    // Create basic user role with self-view permission
    const viewSelfPermission = await Permission.findOne({ name: 'view_users_self' });
    let basicUserRole = await Role.findOne({ name: 'Basic User' });
    if (!basicUserRole && viewSelfPermission) {
        basicUserRole = await Role.create({
            name: 'Basic User',
            description: 'Basic user with self-view permission',
            permissions: [viewSelfPermission._id],
        });
        console.log('✅ Created Basic User role');
    }

    // Assign Basic User role to regular user
    const existingUserRole = await UserRole.findOne({ userId: regularUser._id, roleId: basicUserRole?._id });
    if (!existingUserRole && basicUserRole) {
        await UserRole.create({
            userId: regularUser._id,
            roleId: basicUserRole._id,
        });
        console.log('✅ Assigned Basic User role to regular user');
    }
};

const seed = async () => {
    try {
        await connectDB();

        console.log('\n🌱 Seeding database...\n');

        await seedPermissions();
        await seedDefaultData();

        console.log('\n✅ Seeding completed successfully!\n');

        await mongoose.connection.close();
        process.exit(0);
    } catch (error) {
        console.error('❌ Seeding failed:', error);
        process.exit(1);
    }
};

seed();
