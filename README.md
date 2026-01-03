# Access Control & Permission Management System

A full-stack MERN (MongoDB, Express, React, Node.js) application demonstrating comprehensive access control and permission management with TypeScript.

## 🎯 Overview

This system implements a robust, enterprise-grade access control framework featuring:

- **Role-Based Access Control (RBAC)**: Assign permissions via roles or directly to users
- **Permission Scoping**: Three levels - SELF (own data), TEAM (team data), GLOBAL (all data)
- **Time-Based Access**: Set start dates and expiration dates for roles and permissions
- **Audit Logging**: Immutable audit trail of all access-related changes
- **Admin & User Interfaces**: Separate dashboards for administrators and regular users

## 🏗️ Architecture

### Backend (Node.js + Express + TypeScript)
- **Layered Architecture**: Routes → Controllers → Services → Repositories
- **MongoDB**: Document database with Mongoose ODM
- **JWT Authentication**: Token-based authentication
- **Bcrypt**: Secure password hashing

### Frontend (React + TypeScript)
- **State Management**: Redux Toolkit
- **Routing**: React Router v6
- **API Layer**: Axios with interceptors
- **Custom CSS**: Modern, responsive design system

## 📋 Prerequisites

- Node.js (v18 or higher)
- MongoDB (v6 or higher)
- npm or yarn

## 🚀 Quick Start

### 1. Clone the Repository

```bash
git clone <repository-url>
cd "NEW MACHINE TASK2"
```

### 2. Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file in the `backend` directory with the following content:

```env
PORT=5000
NODE_ENV=development
MONGODB_URI=mongodb://localhost:27017/access-control-system
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
JWT_EXPIRES_IN=24h
FRONTEND_URL=http://localhost:5173
```

Start MongoDB (if not running as a service):

```bash
mongod
```

Seed the database with default data:

```bash
npm run seed
```

Start the backend server:

```bash
npm run dev
```

The backend will be running at `http://localhost:5000`

### 3. Frontend Setup

Open a new terminal:

```bash
cd frontend
npm install
```

Create a `.env` file in the `frontend` directory:

```env
VITE_API_URL=http://localhost:5000/api
```

Start the frontend development server:

```bash
npm run dev
```

The frontend will be running at `http://localhost:5173`

### 4. Access the Application

Open your browser and navigate to: `http://localhost:5173`

**Demo Credentials:**
- **Admin**: admin@example.com / admin123
- **User**: user@example.com / user123

## 📁 Project Structure

```
NEW MACHINE TASK2/
├── backend/                 # Backend application
│   ├── src/
│   │   ├── config/         # Database configuration
│   │   ├── controllers/    # Request handlers
│   │   ├── middleware/     # Auth & permission middleware
│   │   ├── models/         # MongoDB schemas
│   │   ├── repositories/   # Data access layer
│   │   ├── routes/         # API routes
│   │   ├── services/       # Business logic
│   │   ├── types/          # TypeScript types
│   │   ├── utils/          # Utilities (JWT, password, seed)
│   │   └── server.ts       # Entry point
│   ├── package.json
│   └── tsconfig.json
├── frontend/                # Frontend application
│   ├── src/
│   │   ├── components/     # Reusable components
│   │   ├── pages/          # Page components
│   │   ├── services/       # API services
│   │   ├── store/          # Redux store & slices
│   │   ├── types/          # TypeScript types
│   │   ├── App.tsx         # Main app component
│   │   └── main.tsx        # Entry point
│   ├── package.json
│   └── vite.config.ts
└── README.md
```

## 🔑 Core Features

### Access Control
- **Permissions**: Predefined system permissions (e.g., VIEW_USERS, EDIT_USERS)
- **Roles**: Group permissions into reusable roles
- **Direct Assignment**: Assign permissions directly to users (overrides roles)
- **Scope Enforcement**: Backend enforces data access based on permission scope

### Permission Scopes
- **SELF**: User can only access/modify their own data
- **TEAM**: User can access/modify data of users in their team
- **GLOBAL**: User can access/modify all data

### Time-Based Access
- **Start Date**: Permission/role becomes active at a future date
- **Expiration Date**: Permission/role automatically expires
- **Immediate Effect**: Changes take effect without requiring re-login

### Audit Trail
- **Immutable Logs**: All access-related changes are logged
- **Comprehensive Tracking**: Who, what, when, and what changed
- **Admin-Only Access**: Only administrators can view audit logs

## 👥 User Roles

### Administrator
- Create and manage users, roles, teams, and permissions
- Assign roles to users with time-based access
- Assign users to teams
- View comprehensive audit logs
- Subject to the same access control rules (not exempt)

### Regular User
- View own profile
- Access features based on assigned permissions
- See effective permissions in dashboard
- Limited by permission scope

## 🔒 Security Features

- **Password Hashing**: Bcrypt with salt rounds
- **JWT Authentication**: Secure token-based auth
- **Permission Validation**: Every request validated against user permissions
- **Scope Checking**: Data access restricted by permission scope
- **Audit Logging**: Complete audit trail

## 🧪 Testing the System

### Test Permission Scopes

1. **SELF Scope**: 
   - Login as regular user
   - Try to view/edit only your own profile

2. **TEAM Scope**:
   - Login as admin
   - Assign team-level VIEW_USERS permission to a user
   - User can only see users in their team

3. **GLOBAL Scope**:
   - Admin with global permissions can see all users

### Test Time-Based Access

1. Assign a role with a future start date
2. Verify user doesn't have access until start date
3. Assign a role with an expiration date
4. Verify access is revoked after expiration

### Test Audit Logs

1. Perform various admin actions (create user, assign role, etc.)
2. Navigate to Audit Logs page
3. Verify all changes are logged with details

## 🛠️ API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login
- `GET /api/auth/me` - Get current user

### Users (Requires Permissions)
- `GET /api/users` - List users (scope-aware)
- `POST /api/users` - Create user (admin + permission)
- `PUT /api/users/:id` - Update user (permission + scope)
- `DELETE /api/users/:id` - Delete user (admin + permission)
- `POST /api/users/:id/roles` - Assign role (admin)
- `PUT /api/users/:id/team` - Assign team (admin)

### Roles (Admin Only)
- `GET /api/roles` - List roles
- `POST /api/roles` - Create role
- `PUT /api/roles/:id` - Update role
- `DELETE /api/roles/:id` - Delete role
- `POST /api/roles/:id/permissions` - Add permissions

### Teams (Admin Only)
- `GET /api/teams` - List teams
- `POST /api/teams` - Create team
- `PUT /api/teams/:id` - Update team
- `DELETE /api/teams/:id` - Delete team

### Permissions
- `GET /api/permissions` - List all permissions
- `GET /api/permissions/my-permissions` - Get user's effective permissions

### Audit Logs (Admin Only)
- `GET /api/audit` - Get all audit logs
- `GET /api/audit/user/:userId` - Get logs by user
- `GET /api/audit/resource/:resource` - Get logs by resource

## 📝 Assumptions & Trade-offs

### Assumptions
1. MongoDB is available locally or via connection string
2. Single instance deployment (no distributed caching needed)
3. Permissions are predefined by the system
4. Each user belongs to at most one team
5. No nested team hierarchy required

### Trade-offs
1. **No Caching**: Permission checks query database each time (suitable for demo, would add Redis for production)
2. **Simple Auth**: JWT without refresh tokens (production would need token refresh)
3. **No Pagination**: Lists show all items (would add pagination for large datasets)
4. **UI Framework**: Custom CSS instead of component library (demonstrates styling capability)
5. **Error Handling**: Basic error messages (production would have detailed error codes)

## 🚀 Future Improvements

Given more time, the following enhancements would be valuable:

1. **Performance**:
   - Redis caching for permission checks
   - Database query optimization and indexing
   - Implement pagination for large datasets

2. **Security**:
   - Refresh tokens for JWT
   - Rate limiting
   - CSRF protection
   - Password strength requirements

3. **Features**:
   - Permission inheritance and hierarchies
   - Bulk user operations
   - Export audit logs
   - Advanced filtering and search
   - Email notifications for permission changes

4. **Testing**:
   - Unit tests (Jest)
   - Integration tests (Supertest)
   - E2E tests (Playwright)
   - Test coverage > 80%

5. **DevOps**:
   - Docker containerization
   - CI/CD pipeline
   - Environment-based configs
   - Monitoring and logging (ELK stack)

6. **UX Improvements**:
   - Real-time updates (WebSockets)
   - Better form validation
   - Loading states and optimistic UI
   - Dark mode

## 🤝 Development

### Backend Commands

```bash
npm run dev      # Start development server with hot reload
npm run build    # Compile TypeScript to JavaScript
npm start        # Run production build
npm run seed     # Seed database with default data
```

### Frontend Commands

```bash
npm run dev      # Start Vite dev server
npm run build    # Build for production
npm run preview  # Preview production build
```

## 📜 License

This project is for demonstration purposes.

## 👨‍💻 Author

Built as a demonstration of full-stack development skills with focus on:
- Clean architecture and separation of concerns
- Type-safe development with TypeScript
- Security best practices
- Modern frontend and backend patterns
- Clear, maintainable code
