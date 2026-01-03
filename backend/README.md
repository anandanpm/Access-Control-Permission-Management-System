# Backend - Access Control System

## Architecture

The backend follows a strict layered architecture:

```
Routes → Controllers → Services → Repositories → Models
```

### Layers Explained

**Routes**: Define HTTP endpoints and apply middleware
**Controllers**: Handle HTTP requests/responses and validation
**Services**: Contain business logic and orchestrate operations
**Repositories**: Abstract data access operations
**Models**: Mongoose schemas and MongoDB documents

## Database Schema

### User
- email, password (hashed), name, isAdmin, teamId
- References: Team

### Team
- name, description

### Permission
- name, action, resource, scope, description
- Enums: PermissionAction, PermissionResource, PermissionScope

### Role
- name, description, permissions[]
- References: Permission

### UserRole
- userId, roleId, startDate, expirationDate
- References: User, Role

### UserPermission
- userId, permissionId, startDate, expirationDate
- References: User, Permission

### AuditLog
- userId, action, resource, resourceId, changes, timestamp
- Immutable: No updates or deletes allowed

## API Structure

All API routes are prefixed with `/api`

### Authentication (`/api/auth`)
- Public routes for login and registration
- JWT token generation and validation

### Users (`/api/users`)
- Requires authentication
- Permission-based access (VIEW, CREATE, EDIT, DELETE)
- Scope enforcement (SELF, TEAM, GLOBAL)

### Roles (`/api/roles`)
- Admin-only for CUD operations
- View operations require permissions

### Teams (`/api/teams`)
- Admin-only for CUD operations
- View operations require permissions

### Permissions (`/api/permissions`)
- Read-only operations
- Lists available permissions and user's effective permissions

### Audit (`/api/audit`)
- Admin-only access
- Immutable read-only logs

## Middleware

### auth.middleware.ts
- Validates JWT token
- Attaches user to request
- `requireAdmin` for admin-only routes

### permission.middleware.ts
- Checks if user has required permission
- Validates permission scope (SELF, TEAM, GLOBAL)
- Enforces time-based access (startDate, expirationDate)

### error.middleware.ts
- Global error handler
- Returns consistent error responses

## Environment Variables

Required in `.env`:

```env
PORT=5000
NODE_ENV=development
MONGODB_URI=mongodb://localhost:27017/access-control-system
JWT_SECRET=your-secret-key
JWT_EXPIRES_IN=24h
FRONTEND_URL=http://localhost:5173
```

## Database Seeding

Run `npm run seed` to populate the database with:

- Default admin user (admin@example.com / admin123)
- Default regular user (user@example.com / user123)
- Predefined permissions (17 permissions covering all resources)
- Default team ("Engineering")
- Basic user role with self-view permission

## Permission System

### Predefined Permissions

**User Permissions**:
- view_users_self, view_users_team, view_users_global
- edit_users_self, edit_users_team, edit_users_global
- create_users, delete_users

**Role Permissions**:
- view_roles, create_roles, edit_roles, delete_roles

**Team Permissions**:
- view_teams, create_teams, edit_teams, delete_teams

**Audit Permissions**:
- view_audit_logs (admin only)

### Permission Evaluation

1. Fetch user's roles (with time validation)
2. Collect permissions from roles
3. Fetch direct user permissions (with time validation)
4. Merge and deduplicate permissions
5. Check if required permission exists
6. Validate scope if accessing specific resources

## Time-Based Access

Permissions and roles can have:
- `startDate`: Permission becomes active at this date
- `expirationDate`: Permission expires at this date

Validation happens on every request:
```typescript
const now = new Date();
if (startDate && startDate > now) return false;
if (expirationDate && expirationDate < now) return false;
```

## Audit Logging

All significant actions are logged:
- User creation, update, deletion
- Role assignment, removal
- Team assignment
- Role/permission changes
- Authentication events

Logs include:
- Who performed the action (userId)
- What was done (action)
- Which resource (resource, resourceId)
- What changed (changes object)
- When it happened (timestamp)

## Security Features

1. **Password Hashing**: Bcrypt with 10 salt rounds
2. **JWT Tokens**: Signed with secret key, 24-hour expiration
3. **Permission Checks**: Every protected route validates permissions
4. **Scope Enforcement**: Data access restricted by scope
5. **Input Validation**: Express-validator on all inputs
6. **CORS**: Configured for frontend origin only

## Scripts

```bash
npm run dev      # Development with hot reload (nodemon + ts-node)
npm run build    # Compile TypeScript to dist/
npm start        # Run compiled code from dist/
npm run seed     # Seed database with default data
```

## Development

### Adding a New Permission

1. Add to seeding script (`src/utils/seed.ts`)
2. Add enum values if needed (`src/types/enums.ts`)
3. Update middleware usage in routes

### Adding a New Resource

1. Create model (`src/models/`)
2. Create repository (`src/repositories/`)
3. Create service (`src/services/`)
4. Create controller (`src/controllers/`)
5. Create routes (`src/routes/`)
6. Register routes in `src/server.ts`
7. Add permissions and audit logging

## Common Issues

### MongoDB Connection Error
- Ensure MongoDB is running
- Check MONGODB_URI in .env
- Verify network connectivity

### JWT Token Errors
- Check JWT_SECRET is set
- Verify token hasn't expired
- Clear browser localStorage

### Permission Denied
- Check user has required permission
- Verify permission scope matches access level
- Check start/expiration dates

## Testing

Use tools like Postman or curl to test API endpoints:

```bash
# Login
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"admin@example.com","password":"admin123"}'

# Use token in subsequent requests
curl -X GET http://localhost:5000/api/users \
  -H "Authorization: Bearer YOUR_TOKEN"
```
