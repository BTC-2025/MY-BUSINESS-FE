import React from 'react';
import { Outlet, Link } from 'react-router-dom';
import UserDropdown from './UserDropdown';
import PermissionGuard from '../common/PermissionGuard';
import { PERMISSIONS } from '../../constants/permissions';

const DashboardLayout = () => {
  return (
    <div className="flex h-screen bg-gray-100">
      {/* Sidebar */}
      <aside className="w-64 bg-white shadow-md hidden md:flex flex-col">
        <div className="p-4 border-b">
          <h1 className="text-xl font-bold">BPM Dashboard</h1>
        </div>
        <nav className="p-4 flex-1 overflow-y-auto">
          <ul className="space-y-2">
            <li>
              <Link to="/dashboard" className="block px-4 py-2 text-gray-700 hover:bg-gray-100 rounded">
                Overview
              </Link>
            </li>
            <li>
               {/* Just a demonstration layout without strict permission hiding for basic navigation */}
              <Link to="/dashboard/profile" className="block px-4 py-2 text-gray-700 hover:bg-gray-100 rounded">
                Profile
              </Link>
            </li>
            
            <li>
               <Link to="/dashboard/businesses" className="block px-4 py-2 text-gray-700 hover:bg-gray-100 rounded">
                 My Businesses
               </Link>
            </li>
            
            <li>
               <Link to="/dashboard/locations" className="block px-4 py-2 text-gray-700 hover:bg-gray-100 rounded">
                 Locations
               </Link>
            </li>
            
            <li>
               <Link to="/dashboard/ownership" className="block px-4 py-2 text-gray-700 hover:bg-gray-100 rounded">
                 Ownership Claims
               </Link>
            </li>

            <li>
               <Link to="/dashboard/verification" className="block px-4 py-2 text-gray-700 hover:bg-indigo-50 hover:text-indigo-700 rounded transition-colors duration-150">
                 Verification Center
               </Link>
            </li>
            
            <li>
               <Link to="/dashboard/media" className="block px-4 py-2 text-gray-700 hover:bg-indigo-50 hover:text-indigo-700 rounded transition-colors duration-150">
                 Media Gallery
               </Link>
            </li>
            
            <li>
               <Link to="/dashboard/services" className="block px-4 py-2 text-gray-700 hover:bg-indigo-50 hover:text-indigo-700 rounded transition-colors duration-150">
                 Service Catalogs
               </Link>
            </li>
            
            <PermissionGuard requiredPermission={PERMISSIONS.TEAM_READ}>
              <li>
                <div className="px-4 py-2 text-xs font-semibold text-gray-400 uppercase tracking-wider mt-4">
                  Administration
                </div>
                <Link to="/dashboard/team" className="block px-4 py-2 text-gray-700 hover:bg-gray-100 rounded">
                  Team Management
                </Link>
              </li>
            </PermissionGuard>
          </ul>
        </nav>
      </aside>
      
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <header className="bg-white shadow-sm z-10 p-4">
          <div className="flex items-center justify-between">
            <button className="md:hidden">Menu</button>
            <div className="flex items-center justify-end w-full space-x-4">
              <UserDropdown />
            </div>
          </div>
        </header>

        {/* Main Content */}
        <main className="flex-1 overflow-x-hidden overflow-y-auto bg-gray-50 p-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default DashboardLayout;
