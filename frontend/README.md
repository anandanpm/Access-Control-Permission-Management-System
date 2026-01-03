# Frontend - Access Control System

## Architecture

The frontend follows a modern React architecture with Redux for state management:

```
Components → Redux Store → API Services → Backend
```

## Tech Stack

- **React 18**: UI library with hooks
- **TypeScript**: Type-safe development
- **Redux Toolkit**: State management
- **React Router v6**: Client-side routing
- **Axios**: HTTP client with interceptors
- **Vite**: Build tool and dev server
- **Custom CSS**: Modern design system

## Project Structure

```
src/
├── components/
│   ├── Common/           # Reusable components
│   │   ├── Loading.tsx
│   │   └── PrivateRoute.tsx
│   └── Layout/          # Layout components
│       ├── Layout.tsx
│       └── Layout.css
├── pages/
│   ├── Admin/           # Admin pages
│   │   ├── Dashboard.tsx
│   │   ├── Users.tsx (User management)
│   │   ├── Roles.tsx (Role & permission mgmt)
│   │   ├── Teams.tsx
│   │   └── AuditLogs.tsx
│   ├── User/            # User pages
│   │   ├── Dashboard.tsx
│   │   └── Profile.tsx
│   └── Login.tsx
├── services/            # API services
│   ├── api.ts (Axios instance)
│   ├── authService.ts
│   ├── userService.ts
│   ├── roleService.ts
│   ├── teamService.ts
│   ├── permissionService.ts
│   └── auditService.ts
├── store/              # Redux store
│   ├── index.ts (Store config)
│   ├── hooks.ts (Typed hooks)
│   └── slices/
│       ├── authSlice.ts
│       ├── userSlice.ts
│       ├── roleSlice.ts
│       ├── teamSlice.ts
│       ├── auditSlice.ts
│       └── permissionSlice.ts
├── types/              # TypeScript types
│   └── index.ts
├── App.tsx
├── main.tsx
└── index.css
```

## State Management

### Redux Slices

Each slice manages a specific domain:

**authSlice**: User authentication, login/logout, token management
**userSlice**: User CRUD operations
**roleSlice**: Role CRUD and permission assignment
**teamSlice**: Team CRUD operations
**permissionSlice**: Permission listing
**auditSlice**: Audit log fetching

### Async Thunks

All API calls use Redux Toolkit's `createAsyncThunk`:
- Automatic loading states
- Error handling
- Type-safe responses

Example:
```typescript
export const fetchUsers = createAsyncThunk(
  'users/fetchAll',
  async () => {
    const data = await userService.getAll();
    return data.users;
  }
);
```

## Routing

Routes are protected based on authentication and admin status:

```typescript
<PrivateRoute>              // Requires authentication
<PrivateRoute adminOnly>    // Requires admin role
```

### Route Structure
- `/login` - Public login page
- `/` - User dashboard (authenticated)
- `/profile` - User profile (authenticated)
- `/admin` - Admin dashboard (admin only)
- `/admin/users` - User management (admin only)
- `/admin/roles` - Role management (admin only)
- `/admin/teams` - Team management (admin only)
- `/admin/audit` - Audit logs (admin only)

## API Integration

### Axios Configuration

The `api.ts` service creates a configured Axios instance:

```typescript
// Automatic token attachment
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Automatic logout on 401
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // Redirect to login
    }
    return Promise.reject(error);
  }
);
```

### API Services

Each service module provides typed methods:

```typescript
// userService.ts
export const userService = {
  getAll: async () => { ... },
  getById: async (id: string) => { ... },
  create: async (userData) => { ... },
  update: async (id, userData) => { ... },
 delete: async (id) => { ... },
  assignRole: async (userId, roleId, dates) => { ... },
  assignTeam: async (userId, teamId) => { ... },
};
```

## Design System

Custom CSS with CSS variables for theming:

```css
:root {
  --primary-color: #4f46e5;
  --primary-dark: #4338ca;
  --secondary-color: #10b981;
  --danger-color: #ef4444;
  /* ... more colors */
}
```

### Component Classes

**Layout**: `.container`, `.card`, `.card-header`, `.card-title`
**Forms**: `.form-group`, `.form-label`, `.form-input`, `.form-select`
**Buttons**: `.btn`, `.btn-primary`, `.btn-secondary`, `.btn-danger`, `.btn-sm`
**Tables**: `.table` with responsive styling
**Badges**: `.badge`, `.badge-success`, `.badge-danger`, `.badge-info`
**Modals**: `.modal-overlay`, `.modal`, `.modal-buttons`
**Utilities**: `.flex`, `.flex-between`, `.flex-gap`, `.text-center`

## Key Features

### Admin Pages

**Users Page**:
- List all users
- Create new users
- Assign roles with time-based access
- Assign teams
- Delete users

**Roles Page**:
- List all roles
- Create new roles
- Manage permissions for roles
- Delete roles

**Teams Page**:
- List all teams
- Create new teams
- Delete teams

**Audit Logs Page**:
- View immutable audit trail
- See who did what and when
- Detailed change tracking

### User Pages

**Dashboard**:
- View own information
- See assigned permissions
- Permission scope badges

**Profile**:
- View profile details
- See team assignment
- See role (admin/user)

## Authentication Flow

1. User submits login form
2. Frontend calls `/api/auth/login`
3. Backend validates and returns token + user object
4. Frontend stores token in localStorage
5. Redux state updated with user info
6. User redirected to appropriate dashboard
7. All subsequent requests include token in Authorization header

## Permission Display

Users can see their effective permissions on the dashboard:
- Permission name
- Description
- Scope badge (SELF, TEAM, GLOBAL)

## Development

### Environment Variables

Create `.env` in frontend directory:

```env
VITE_API_URL=http://localhost:5000/api
```

### Scripts

```bash
npm run dev      # Start Vite dev server (port 5173)
npm run build    # Build for production
npm run preview  # Preview production build
npm run lint     # Run ESLint
```

### Adding a New Page

1. Create component in `src/pages/`
2. Create Redux slice if needed in `src/store/slices/`
3. Create API service in `src/services/`
4. Add route in `App.tsx`
5. Add navigation link in `Layout.tsx`

### Styling Guidelines

- Use CSS variables for colors
- Follow existing class naming conventions
- Keep component-specific styles in separate `.css` files
- Use utility classes for common patterns

## Common Issues

### Token Expiration
- Tokens expire after 24 hours
- User is automatically logged out
- Clear localStorage if issues persist

### CORS Errors
- Ensure backend FRONTEND_URL matches your dev server
- Check Vite proxy configuration

### State Not Updating
- Check Redux DevTools for action flow
- Verify async thunk is being dispatched
- Check if data is being returned from API

## Type Safety

All components and services are fully typed:

```typescript
interface User {
  _id: string;
  email: string;
  name: string;
  isAdmin: boolean;
  teamId?: Team;
  createdAt: string;
  updatedAt: string;
}
```

Redux hooks are typed:
```typescript
const dispatch = useAppDispatch();  // Typed dispatch
const user = useAppSelector((state) => state.auth.user);  // Typed selector
```

## Testing Locally

1. Start backend: `cd backend && npm run dev`
2. Start frontend: `cd frontend && npm run dev`
3. Open http://localhost:5173
4. Login with demo credentials
5. Test admin features (create users, roles, etc.)
6. Test user features (view permissions, profile)

## Production Build

```bash
npm run build
```

Output in `dist/` directory, ready for deployment to:
- Vercel
- Netlify
- AWS S3 + CloudFront
- Any static hosting service

Configure environment variables in your hosting platform.
