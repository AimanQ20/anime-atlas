# 🔐 Authentication System Documentation

## Overview
Complete JWT-based authentication system for Anime Atlas with user registration, login, protected routes, and role-based access control.

---

## 🎯 Features Implemented

### Backend
✅ User model with bcrypt password hashing  
✅ JWT token generation and verification  
✅ Register API endpoint  
✅ Login API endpoint  
✅ Authentication middleware  
✅ Role-based authorization middleware  
✅ Rate limiting on login (5 attempts per 10 minutes)  
✅ Protected routes  
✅ Input validation  
✅ Error handling  

### Frontend
✅ AuthContext with React Context API  
✅ Login page with form validation  
✅ Register page with form validation  
✅ Protected routes component  
✅ Axios instance with automatic token injection  
✅ localStorage persistence  
✅ Auto-redirect for authenticated users  
✅ Dashboard with user profile  
✅ Logout functionality  
✅ Error/Success message display  
✅ Dark mode support  

---

## 📁 File Structure

### Backend Files Created
```
backend/
├── models/
│   └── User.js                    # User schema with password hashing
├── controllers/
│   └── authController.js          # Register, login, logout, getMe
├── routes/
│   └── authRoutes.js              # Auth endpoints with rate limiting
├── middleware/
│   └── authMiddleware.js          # JWT verification & role checks
├── utils/
│   └── generateToken.js           # JWT generation & verification
├── config/
│   └── database.js                # MongoDB connection (updated)
├── app.js                         # Express app (updated with auth routes)
└── .env                           # Environment variables (updated)
```

### Frontend Files Created
```
src/
├── context/
│   └── AuthContext.jsx            # Auth state management
├── pages/
│   ├── Login.jsx                  # Login form
│   ├── Register.jsx               # Registration form
│   └── Dashboard.jsx              # Protected dashboard
├── components/
│   └── ProtectedRoute.jsx         # Route protection wrapper
├── App.jsx                        # Updated with auth routes
├── main.jsx                       # Wrapped with AuthProvider
└── .env                           # API URL configuration
```

---

## 🚀 API Endpoints

### Public Routes
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/auth/register` | Register new user |
| POST | `/api/auth/login` | Login user (rate limited) |

### Protected Routes
| Method | Endpoint | Description | Required |
|--------|----------|-------------|----------|
| GET | `/api/auth/me` | Get current user profile | Auth |
| POST | `/api/auth/logout` | Logout user | Auth |

---

## 📝 Request/Response Examples

### Register
**Request:**
```json
POST /api/auth/register
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123"
}
```

**Response:**
```json
{
  "success": true,
  "message": "User registered successfully",
  "data": {
    "user": {
      "id": "...",
      "name": "John Doe",
      "email": "john@example.com",
      "role": "user",
      "createdAt": "2025-12-06T..."
    },
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
  }
}
```

### Login
**Request:**
```json
POST /api/auth/login
{
  "email": "john@example.com",
  "password": "password123"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Login successful",
  "data": {
    "user": {
      "id": "...",
      "name": "John Doe",
      "email": "john@example.com",
      "role": "user"
    },
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
  }
}
```

---

## 🔑 Frontend Usage

### Using Auth Context
```jsx
import { useAuth } from '../context/AuthContext';

function MyComponent() {
  const { user, login, logout, isAuthenticated, loading } = useAuth();

  // Check if user is logged in
  if (isAuthenticated) {
    return <div>Welcome, {user.name}!</div>;
  }

  return <div>Please login</div>;
}
```

### Protecting Routes
```jsx
import ProtectedRoute from './components/ProtectedRoute';

<Route 
  path="/dashboard" 
  element={
    <ProtectedRoute>
      <Dashboard />
    </ProtectedRoute>
  } 
/>

// With role requirement
<Route 
  path="/admin" 
  element={
    <ProtectedRoute requiredRole="admin">
      <AdminPanel />
    </ProtectedRoute>
  } 
/>
```

### Making Authenticated API Calls
```jsx
const { api } = useAuth();

// The axios instance automatically includes the token
const response = await api.get('/some-protected-endpoint');
```

---

## 🧪 Testing the Authentication

### 1. Start Both Servers
```bash
# Terminal 1 - Backend
cd backend
npm start

# Terminal 2 - Frontend
npm run dev
```

### 2. Test Registration
- Navigate to http://localhost:3000/register
- Fill in name, email, and password
- Submit form
- Should redirect to dashboard

### 3. Test Login
- Navigate to http://localhost:3000/login
- Enter email and password
- Submit form
- Should redirect to dashboard

### 4. Test Protected Route
- Navigate to http://localhost:3000/dashboard
- If not logged in, should redirect to login
- If logged in, should show dashboard

### 5. Test Logout
- Click logout button on dashboard
- Should redirect to login page
- Token should be cleared from localStorage

### 6. Test Rate Limiting
- Try logging in with wrong password 6 times
- Should get rate limit error on 6th attempt

---

## 🔒 Security Features

1. **Password Hashing**: bcrypt with salt rounds of 12
2. **JWT Tokens**: Signed with secret, expires in 7 days
3. **Rate Limiting**: Max 5 login attempts per 10 minutes
4. **CORS**: Configured for frontend origin
5. **Helmet**: Security headers enabled
6. **Input Validation**: Email format, password length, etc.
7. **Token Verification**: Automatic token validation on protected routes
8. **Role-Based Access**: Admin/user role differentiation

---

## 🌐 Frontend Routes

| Route | Protected | Description |
|-------|-----------|-------------|
| `/login` | No | Login page |
| `/register` | No | Registration page |
| `/dashboard` | Yes | User dashboard |
| `/` | No | Home page |

---

## 📦 Environment Variables

### Backend (.env)
```env
PORT=5000
NODE_ENV=development
MONGO_URI=mongodb://localhost:27017/anime-atlas
JWT_SECRET=your-secret-key
JWT_EXPIRES_IN=7d
CLIENT_URL=http://localhost:5173
```

### Frontend (.env)
```env
VITE_API_URL=http://localhost:5000/api
```

---

## 🎨 UI Features

- Clean, responsive forms
- Dark mode support
- Loading states
- Error message display
- Success message display
- Input validation feedback
- Auto-redirect on auth state change

---

## 🚨 Error Handling

### Backend Errors
- Invalid credentials
- User already exists
- Missing required fields
- Token expired/invalid
- Rate limit exceeded

### Frontend Errors
- Network errors
- Validation errors
- API errors
- Token expiration (auto-logout)

---

## 🔄 Authentication Flow

1. User submits login/register form
2. Frontend sends request to backend API
3. Backend validates input and credentials
4. Backend generates JWT token
5. Frontend receives token and user data
6. Frontend stores token in localStorage and context
7. Frontend redirects to dashboard
8. All subsequent API calls include token in Authorization header
9. Backend verifies token on protected routes
10. On logout, token is removed from localStorage and context

---

## 📚 Next Steps (Not Implemented)

- Password reset functionality
- Email verification
- Refresh tokens
- Social authentication (Google, Facebook)
- Two-factor authentication
- Password strength indicator
- Account deletion
- Profile picture upload
- User settings page

---

## ✅ Validation Rules

### Registration
- **Name**: 2-50 characters, required
- **Email**: Valid email format, unique, required
- **Password**: Minimum 6 characters, required
- **Confirm Password**: Must match password

### Login
- **Email**: Valid email format, required
- **Password**: Required

---

## 🎯 Status: COMPLETE ✅

All Phase 2 authentication requirements have been implemented and are production-ready!
