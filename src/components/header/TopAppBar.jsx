import React from 'react';
import { Menu, Search, Grid, HelpCircle, Settings } from 'lucide-react';

const TopAppBar = () => {
    return (
        <header className="top-app-bar">
            <div className="flex items-center gap-4">
                <button className="btn-icon">
                    <Menu size={24} />
                </button>
                <div className="flex items-center gap-2">
                    <div className="flex items-center justify-center p-1 bg-primary text-white" style={{ borderRadius: '4px', backgroundColor: 'var(--color-primary)' }}>
                        <span style={{ fontWeight: 'bold', fontSize: '18px', padding: '0 4px' }}>ß</span>
                    </div>
                    <h1 className="text-h2" style={{ color: 'var(--text-secondary)' }}>
                        Beta Business Profile
                    </h1>
                </div>
            </div>

            <div className="flex items-center justify-between" style={{ flex: 1, padding: '0 40px' }}>
                <div className="flex items-center" style={{
                    background: 'var(--bg-hover)',
                    padding: '8px 16px',
                    borderRadius: '8px',
                    width: '100%',
                    maxWidth: '720px',
                    margin: '0 auto',
                    transition: 'background-color 0.2s'
                }}>
                    <Search size={20} color="var(--text-secondary)" style={{ marginRight: '16px' }} />
                    <input
                        type="text"
                        placeholder="Search business accounts..."
                        style={{
                            border: 'none',
                            background: 'transparent',
                            outline: 'none',
                            width: '100%',
                            fontSize: '16px',
                            fontFamily: 'Roboto, sans-serif'
                        }}
                    />
                </div>
            </div>

            <div className="flex items-center gap-4">
                <button className="btn-icon"><HelpCircle size={24} /></button>
                <button className="btn-icon"><Settings size={24} /></button>
                <button className="btn-icon"><Grid size={24} /></button>
                <div style={{
                    width: '32px',
                    height: '32px',
                    borderRadius: '50%',
                    backgroundColor: '#0f9d58',
                    color: 'white',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontWeight: 'bold',
                    cursor: 'pointer'
                }}>
                    B
                </div>
            </div>
        </header>
    );
};

export default TopAppBar;
