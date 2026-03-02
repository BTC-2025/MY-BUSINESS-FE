import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import { BusinessProvider } from './context/BusinessContext';

// Public Pages
import Landing from './pages/public/Landing';
import Login from './pages/public/Login';
import Register from './pages/public/Register';

// Portal Pages
import BusinessList from './pages/portal/BusinessList';
import AddBusiness from './pages/portal/AddBusiness';

// Dashboard
import DashboardLayout from './components/layout/DashboardLayout';
import Home from './pages/Home';
import Info from './pages/Info';
import Reviews from './pages/Reviews';
import Photos from './pages/Photos';
import Users from './pages/Users';
import Settings from './pages/Settings';

const ProtectedRoute = ({ children }) => {
  const { user, loading } = useAuth();
  if (loading) return <div>Loading...</div>;
  if (!user) return <Navigate to="/login" replace />;
  return children;
};

const PublicRoute = ({ children }) => {
  const { user, loading } = useAuth();
  if (loading) return <div>Loading...</div>;
  if (user) return <Navigate to="/businesses" replace />;
  return children;
};

function AppRoutes() {
  return (
    <Routes>
      {/* Public Routes */}
      <Route path="/" element={<PublicRoute><Landing /></PublicRoute>} />
      <Route path="/login" element={<PublicRoute><Login /></PublicRoute>} />
      <Route path="/register" element={<PublicRoute><Register /></PublicRoute>} />

      {/* Protected Portal Routes */}
      <Route path="/businesses" element={<ProtectedRoute><BusinessList /></ProtectedRoute>} />
      <Route path="/businesses/add" element={<ProtectedRoute><AddBusiness /></ProtectedRoute>} />

      {/* Protected Dashboard Routes */}
      <Route path="/dashboard/:businessId" element={<ProtectedRoute><DashboardLayout /></ProtectedRoute>}>
        <Route index element={<Navigate to="home" replace />} />
        <Route path="home" element={<Home />} />
        <Route path="info" element={<Info />} />
        <Route path="reviews" element={<Reviews />} />
        <Route path="photos" element={<Photos />} />
        <Route path="users" element={<Users />} />
        <Route path="settings" element={<Settings />} />
      </Route>

      {/* Fallback */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

function App() {
  return (
    <AuthProvider>
      <BusinessProvider>
        <AppRoutes />
      </BusinessProvider>
    </AuthProvider>
  );
}

export default App;
