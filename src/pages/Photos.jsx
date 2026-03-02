import React from 'react';
import { Camera, Plus, MapPin, Grid, Image as ImageIcon } from 'lucide-react';

const emptyPhotosData = Array(6).fill(null);

const Photos = () => {
    return (
        <div className="flex-col">
            <div className="flex items-center justify-between mb-6">
                <h1 className="text-h1">Photos</h1>
                <button className="btn btn-primary flex items-center gap-2">
                    <Plus size={18} />
                    Add photos
                </button>
            </div>

            <div className="flex gap-4 mb-6 border-b" style={{ borderBottom: '1px solid var(--border-color)', paddingBottom: '16px' }}>
                <button className="text-body font-medium flex items-center gap-2 pb-2" style={{ color: 'var(--color-primary)', borderBottom: '2px solid var(--color-primary)', marginBottom: '-17px' }}>
                    <Grid size={18} /> Overview
                </button>
                <button className="text-body text-muted flex items-center gap-2 pb-2" style={{ marginBottom: '-17px' }}>
                    <MapPin size={18} /> By owner
                </button>
                <button className="text-body text-muted flex items-center gap-2 pb-2" style={{ marginBottom: '-17px' }}>
                    <Camera size={18} /> By customer
                </button>
            </div>

            <div className="flex gap-6 mb-8">
                <div className="card flex items-center gap-4 cursor-pointer" style={{ flex: 1, marginBottom: 0 }}>
                    <div style={{ padding: '12px', backgroundColor: 'var(--color-primary-light)', borderRadius: '50%', color: 'var(--color-primary)' }}>
                        <ImageIcon size={24} />
                    </div>
                    <div className="flex-col">
                        <span className="text-body" style={{ fontWeight: 500 }}>Logo</span>
                        <span className="text-caption text-muted">Help customers recognize your business on Google</span>
                    </div>
                </div>

                <div className="card flex items-center gap-4 cursor-pointer" style={{ flex: 1, marginBottom: 0 }}>
                    <div style={{ padding: '12px', backgroundColor: 'var(--color-primary-light)', borderRadius: '50%', color: 'var(--color-primary)' }}>
                        <ImageIcon size={24} />
                    </div>
                    <div className="flex-col">
                        <span className="text-body" style={{ fontWeight: 500 }}>Cover photo</span>
                        <span className="text-caption text-muted">Showcase your business at the top of your profile</span>
                    </div>
                </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))', gap: '24px' }}>
                {emptyPhotosData.map((_, i) => (
                    <div key={i} style={{
                        aspectRatio: '4/3',
                        backgroundColor: 'var(--bg-hover)',
                        borderRadius: '8px',
                        border: '1px dashed var(--border-color)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        cursor: 'pointer'
                    }}>
                        <ImageIcon size={32} color="var(--text-disabled)" />
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Photos;
