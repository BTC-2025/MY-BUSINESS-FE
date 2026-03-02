import React from 'react';
import { Outlet } from 'react-router-dom';
import Sidebar from '../sidebar/Sidebar';
import TopAppBar from '../header/TopAppBar';

const DashboardLayout = () => {
    return (
        <div className="app-container">
            <TopAppBar />
            <Sidebar />
            <main className="main-content">
                <Outlet />
            </main>
        </div>
    );
};

export default DashboardLayout;
