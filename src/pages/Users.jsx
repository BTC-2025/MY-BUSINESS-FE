import React from 'react';
import { UserPlus, MoreVertical } from 'lucide-react';

const usersData = [
    { id: 1, name: "Admin User", email: "admin@betasoftnet.com", role: "Primary owner", status: "Active" },
    { id: 2, name: "Manager One", email: "manager@betasoftnet.com", role: "Manager", status: "Active" },
    { id: 3, name: "Support Team", email: "support@betasoftnet.com", role: "Site manager", status: "Invitation pending" }
];

const Users = () => {
    return (
        <div className="flex-col max-w-4xl">
            <div className="flex items-center justify-between mb-6">
                <h1 className="text-h1">Users</h1>
                <button className="btn btn-primary flex items-center gap-2">
                    <UserPlus size={18} />
                    Add users
                </button>
            </div>

            <div className="card" style={{ padding: '0' }}>
                <div style={{ padding: '16px 24px', borderBottom: '1px solid var(--border-color)', backgroundColor: 'var(--bg-hover)' }}>
                    <span className="text-body" style={{ fontWeight: 500 }}>Manage who can access your Business Profile</span>
                </div>

                {usersData.map((user, i) => (
                    <div key={user.id} className="flex items-center justify-between hover-bg-gray" style={{
                        padding: '20px 24px',
                        borderBottom: i !== usersData.length - 1 ? '1px solid var(--border-color)' : 'none',
                        transition: 'background-color 0.2s'
                    }}>
                        <div className="flex items-center gap-4">
                            <div style={{
                                width: '40px',
                                height: '40px',
                                borderRadius: '50%',
                                backgroundColor: 'var(--color-primary)',
                                color: 'white',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                fontWeight: 'bold',
                                fontSize: '18px'
                            }}>
                                {user.name[0]}
                            </div>
                            <div className="flex-col">
                                <span className="text-body" style={{ fontWeight: 500, display: 'flex', alignItems: 'center', gap: '8px' }}>
                                    {user.name}
                                    {user.status === 'Invitation pending' && <span className="badge badge-warning" style={{ fontSize: '10px', padding: '2px 6px' }}>Pending</span>}
                                </span>
                                <span className="text-caption text-muted">{user.email}</span>
                            </div>
                        </div>

                        <div className="flex items-center gap-6">
                            <span className="text-body text-muted">{user.role}</span>
                            <button className="btn-icon"><MoreVertical size={20} /></button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Users;
