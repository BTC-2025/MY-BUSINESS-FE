import React from 'react';
import { Outlet } from 'react-router-dom';

const AdminLayout = () => {
  return (
    <div className="flex h-screen bg-gray-900 text-white">
      {/* Admin Sidebar PlaceHolder */}
      <aside className="w-64 bg-gray-800 shadow-xl hidden md:block">
        <div className="p-4 border-b border-gray-700">
          <h1 className="text-xl font-bold text-red-500">Admin Panel</h1>
        </div>
        <nav className="p-4">
          <ul>
            <li className="mb-2"><a href="#" className="hover:text-red-400">Users</a></li>
            <li className="mb-2"><a href="#" className="hover:text-red-400">System Logs</a></li>
          </ul>
        </nav>
      </aside>
      
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Header PlaceHolder */}
        <header className="bg-gray-800 shadow-sm z-10 p-4 border-b border-gray-700">
          <div className="flex items-center justify-between">
            <span className="font-semibold">Super Admin</span>
          </div>
        </header>

        {/* Main Content */}
        <main className="flex-1 overflow-x-hidden overflow-y-auto bg-gray-900 p-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default AdminLayout;
