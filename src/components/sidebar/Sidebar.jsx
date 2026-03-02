import React from 'react';
import { NavLink, useParams } from 'react-router-dom';
import {
    Home,
    Store,
    MessageSquare,
    Images,
    Settings,
    Users,
    LayoutDashboard
} from 'lucide-react';

const navItems = [
    { path: 'home', label: 'Home', icon: Home },
    { path: 'info', label: 'Info', icon: Store },
    { path: 'reviews', label: 'Reviews', icon: MessageSquare },
    { path: 'photos', label: 'Photos', icon: Images },
    { path: 'users', label: 'Users', icon: Users },
    { path: 'settings', label: 'Settings', icon: Settings },
];

const Sidebar = () => {
    const { businessId } = useParams();

    return (
        <aside className="sidebar">
            <nav>
                <ul>
                    {navItems.map((item) => {
                        const Icon = item.icon;
                        return (
                            <li key={item.path}>
                                <NavLink
                                    to={`/dashboard/${businessId}/${item.path}`}
                                    className={({ isActive }) => `sidebar-nav-item ${isActive ? 'active' : ''}`}
                                >
                                    <Icon className="icon" />
                                    <span>{item.label}</span>
                                </NavLink>
                            </li>
                        );
                    })}
                </ul>
            </nav>
        </aside>
    );
};

export default Sidebar;
