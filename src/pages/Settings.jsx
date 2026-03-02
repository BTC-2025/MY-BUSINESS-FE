import React from 'react';
import { Bell, Globe, Lock, Smartphone, ChevronRight } from 'lucide-react';

const Settings = () => {
    return (
        <div className="flex-col max-w-4xl">
            <div className="flex items-center justify-between mb-6">
                <h1 className="text-h1">Settings</h1>
            </div>

            <div className="card" style={{ padding: '0' }}>
                <div className="flex items-center justify-between cursor-pointer" style={{ padding: '24px', borderBottom: '1px solid var(--border-color)' }}>
                    <div className="flex gap-4">
                        <Globe size={24} className="text-muted" style={{ marginTop: '2px' }} />
                        <div className="flex-col">
                            <span className="text-body" style={{ fontWeight: 500, fontSize: '16px' }}>Language and region</span>
                            <span className="text-body text-muted mt-1">English (United States)</span>
                        </div>
                    </div>
                    <ChevronRight size={20} className="text-muted" />
                </div>

                <div className="flex items-center justify-between cursor-pointer" style={{ padding: '24px', borderBottom: '1px solid var(--border-color)' }}>
                    <div className="flex gap-4">
                        <Bell size={24} className="text-muted" style={{ marginTop: '2px' }} />
                        <div className="flex-col">
                            <span className="text-body" style={{ fontWeight: 500, fontSize: '16px' }}>Notifications</span>
                            <span className="text-body text-muted mt-1">Manage email and mobile alerts for customer reviews, questions, and more</span>
                        </div>
                    </div>
                    <ChevronRight size={20} className="text-muted" />
                </div>

                <div className="flex items-center justify-between cursor-pointer" style={{ padding: '24px', borderBottom: '1px solid var(--border-color)' }}>
                    <div className="flex gap-4">
                        <Smartphone size={24} className="text-muted" style={{ marginTop: '2px' }} />
                        <div className="flex-col">
                            <span className="text-body" style={{ fontWeight: 500, fontSize: '16px' }}>Linked accounts</span>
                            <span className="text-body text-muted mt-1">Connect your Business Profile with Google Ads</span>
                        </div>
                    </div>
                    <ChevronRight size={20} className="text-muted" />
                </div>

                <div className="flex items-center justify-between cursor-pointer" style={{ padding: '24px' }}>
                    <div className="flex gap-4">
                        <Lock size={24} className="text-muted" style={{ marginTop: '2px' }} />
                        <div className="flex-col">
                            <span className="text-body" style={{ fontWeight: 500, fontSize: '16px' }}>Privacy and data</span>
                            <span className="text-body text-muted mt-1">Manage how your profile information is used</span>
                        </div>
                    </div>
                    <ChevronRight size={20} className="text-muted" />
                </div>
            </div>
        </div>
    );
};

export default Settings;
