import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

// Wraps a page to restrict it to certain roles.
// Usage: <ProtectedRoute roles={['admin']}><AdminDashboard /></ProtectedRoute>
//
// 1. If NOT logged in → redirect to /login
// 2. If logged in but WRONG role → redirect to / (home)
// 3. If logged in with correct role → render the page
const ProtectedRoute = ({ children, roles }) => {
  const { user } = useAuth();

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  if (roles && !roles.includes(user.role)) {
    return <Navigate to="/" replace />;
  }

  return children;
};

export default ProtectedRoute;
