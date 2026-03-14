import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';

// Layouts
import AuthLayout from '../components/layout/AuthLayout';
import DashboardLayout from '../components/layout/DashboardLayout';
import AdminLayout from '../components/layout/AdminLayout';
import ProtectedRoute from '../components/layout/ProtectedRoute';

// Auth Pages
import Login from '../pages/Auth/Login';
import Register from '../pages/Auth/Register';
import ForgotPassword from '../pages/Auth/ForgotPassword';
import ResetPassword from '../pages/Auth/ResetPassword';
import ChangePassword from '../pages/Auth/ChangePassword';
import AcceptInvite from '../pages/Auth/AcceptInvite';

// Profile Page
import Profile from '../pages/Profile/Profile';

// Team Pages
import TeamList from '../pages/Dashboard/Team/TeamList';

// Business Pages
import MyBusinesses from '../pages/Dashboard/Business/MyBusinesses';
import CreateBusiness from '../pages/Dashboard/Business/CreateBusiness';
import EditBusiness from '../pages/Dashboard/Business/EditBusiness';
import BusinessDetails from '../pages/Dashboard/Business/BusinessDetails';

// Ownership Pages
import ClaimBusiness from '../pages/Dashboard/Ownership/ClaimBusiness';
import OwnershipRequests from '../pages/Dashboard/Ownership/OwnershipRequests';
import RequestDetails from '../pages/Dashboard/Ownership/RequestDetails';

// Location Pages
import GroupManagement from '../pages/Dashboard/Locations/GroupManagement';
import LocationList from '../pages/Dashboard/Locations/LocationList';
import LocationForm from '../pages/Dashboard/Locations/LocationForm';
import LocationDetails from '../pages/Dashboard/Locations/LocationDetails';

// Verification Pages
import VerificationCenter from '../pages/Dashboard/Verification/VerificationCenter';
import VerificationForm from '../pages/Dashboard/Verification/VerificationForm';
import VerificationReview from '../pages/Admin/VerificationReview';

// Media Pages
import MediaManager from '../pages/Dashboard/Media/MediaManager';
import MediaModeration from '../pages/Admin/MediaModeration';

// Service Pages
import ServiceList from '../pages/Dashboard/Services/ServiceList';

// Placeholders
const DashboardHome = () => <div>Dashboard Home</div>;
const AdminHome = () => <div>Admin Home</div>;
const NotFound = () => <div>404 Not Found</div>;

export const AppRoutes = () => {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/dashboard" replace />} />
      
      {/* Auth Routes */}
      <Route element={<AuthLayout />}>
        <Route path="/auth/login" element={<Login />} />
        <Route path="/auth/register" element={<Register />} />
        <Route path="/auth/forgot-password" element={<ForgotPassword />} />
        <Route path="/auth/reset-password/:token" element={<ResetPassword />} />
        <Route path="/auth/accept-invite/:token" element={<AcceptInvite />} />
      </Route>

      {/* Dashboard Routes (Protected) */}
      <Route element={<ProtectedRoute />}>
        <Route path="/dashboard" element={<DashboardLayout />}>
          <Route index element={<DashboardHome />} />
          <Route path="profile" element={<Profile />} />
          <Route path="settings/password" element={<ChangePassword />} />
          
          {/* Team */}
          <Route path="team" element={<TeamList />} />
          
          {/* Businesses */}
          <Route path="businesses" element={<MyBusinesses />} />
          <Route path="businesses/new" element={<CreateBusiness />} />
          <Route path="businesses/:id/edit" element={<EditBusiness />} />
          <Route path="businesses/:id" element={<BusinessDetails />} />
          
          {/* Ownership */}
          <Route path="ownership" element={<OwnershipRequests />} />
          <Route path="ownership/claim" element={<ClaimBusiness />} />
          <Route path="ownership/:id" element={<RequestDetails />} />
          
          {/* Locations */}
          <Route path="groups" element={<GroupManagement />} />
          <Route path="locations" element={<LocationList />} />
          <Route path="locations/new" element={<LocationForm />} />
          <Route path="locations/:id/edit" element={<LocationForm />} />
          <Route path="locations/:id" element={<LocationDetails />} />
          
          {/* Verification (User Side) */}
          <Route path="verification" element={<VerificationCenter />} />
          <Route path="verification/new" element={<VerificationForm />} />

          {/* Media (User Side) */}
          <Route path="media" element={<MediaManager />} />
          
          {/* Services */}
          <Route path="services" element={<ServiceList />} />
          
          {/* Further dashboard feature modules will go here */}
        </Route>
      </Route>


      {/* Admin Routes (Protected & Restricted - placeholders for now but inside ProtectedRoute) */}
      <Route element={<ProtectedRoute />}>
        <Route path="/admin" element={<AdminLayout />}>
          <Route index element={<AdminHome />} />
          <Route path="verification" element={<VerificationReview />} />
          <Route path="media" element={<MediaModeration />} />
        </Route>
      </Route>

      {/* Fallback */}
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
};

export default AppRoutes;

