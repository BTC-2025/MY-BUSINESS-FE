import React from 'react';
import { ShieldCheck, Eye, MousePointerClick, TrendingUp, Star, Phone } from 'lucide-react';

const Home = () => {
    return (
        <div className="flex-col gap-6">
            <div className="flex items-center justify-between mb-4">
                <h1 className="text-h1">Beta Softnet</h1>
                <div className="badge badge-success">
                    <ShieldCheck size={16} className="mr-1" style={{ marginRight: '4px' }} />
                    Verified
                </div>
            </div>

            <div className="flex gap-4 mb-6">
                <div className="card" style={{ flex: 1, marginBottom: 0 }}>
                    <div className="flex items-center justify-between mb-2">
                        <span className="text-body text-muted">Views</span>
                        <Eye size={20} className="text-muted" />
                    </div>
                    <div className="text-h1">24.5K</div>
                    <div className="flex items-center mt-2 text-success" style={{ color: 'var(--color-success)', fontSize: '12px' }}>
                        <TrendingUp size={14} style={{ marginRight: '4px' }} />
                        <span>+12% this month</span>
                    </div>
                </div>

                <div className="card" style={{ flex: 1, marginBottom: 0 }}>
                    <div className="flex items-center justify-between mb-2">
                        <span className="text-body text-muted">Clicks</span>
                        <MousePointerClick size={20} className="text-muted" />
                    </div>
                    <div className="text-h1">3,492</div>
                    <div className="flex items-center mt-2 text-success" style={{ color: 'var(--color-success)', fontSize: '12px' }}>
                        <TrendingUp size={14} style={{ marginRight: '4px' }} />
                        <span>+8% this month</span>
                    </div>
                </div>

                <div className="card" style={{ flex: 1, marginBottom: 0 }}>
                    <div className="flex items-center justify-between mb-2">
                        <span className="text-body text-muted">Calls</span>
                        <Phone size={20} className="text-muted" />
                    </div>
                    <div className="text-h1">482</div>
                    <div className="flex items-center mt-2 text-success" style={{ color: 'var(--color-success)', fontSize: '12px' }}>
                        <TrendingUp size={14} style={{ marginRight: '4px' }} />
                        <span>+15% this month</span>
                    </div>
                </div>
            </div>

            <div className="flex gap-6">
                <div className="flex-col gap-4" style={{ flex: 2 }}>
                    <div className="card">
                        <h2 className="card-title">Complete your profile</h2>
                        <p className="text-body mb-4">A complete profile is 7x more likely to be found in search.</p>
                        <div className="flex items-center gap-4">
                            <div style={{ flex: 1, height: '8px', backgroundColor: 'var(--border-color)', borderRadius: '4px', overflow: 'hidden' }}>
                                <div style={{ width: '80%', height: '100%', backgroundColor: 'var(--color-primary)' }}></div>
                            </div>
                            <span className="text-body" style={{ fontWeight: 'bold' }}>80%</span>
                        </div>
                        <div className="flex gap-2 mt-4">
                            <button className="btn btn-outline" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                                <Star size={18} />
                                Add a logo
                            </button>
                        </div>
                    </div>

                    <div className="card">
                        <h2 className="card-title">Latest Reviews</h2>
                        <div className="flex-col gap-4 mt-4">
                            <div style={{ paddingBottom: '16px', borderBottom: '1px solid var(--border-color)' }}>
                                <div className="flex items-center justify-between mb-2">
                                    <span className="text-body" style={{ fontWeight: 'bold' }}>Sarah Jenkins</span>
                                    <div className="flex text-warning">
                                        <Star size={16} fill="currentColor" color="var(--color-warning)" />
                                        <Star size={16} fill="currentColor" color="var(--color-warning)" />
                                        <Star size={16} fill="currentColor" color="var(--color-warning)" />
                                        <Star size={16} fill="currentColor" color="var(--color-warning)" />
                                        <Star size={16} fill="currentColor" color="var(--color-warning)" />
                                    </div>
                                </div>
                                <p className="text-body text-muted">"Great service and very professional team. Highly recommend Beta Softnet for IT solutions."</p>
                                <div className="mt-2">
                                    <span className="text-primary cursor-pointer text-body" style={{ fontWeight: 500, color: 'var(--color-primary)' }}>Reply</span>
                                </div>
                            </div>
                        </div>
                        <button className="btn mt-4 w-full" style={{ textAlign: 'center', justifyContent: 'center', color: 'var(--color-primary)' }}>
                            View all reviews
                        </button>
                    </div>
                </div>

                <div className="flex-col gap-4" style={{ flex: 1 }}>
                    <div className="card">
                        <h2 className="card-title">Business Status</h2>
                        <div className="mt-4 flex items-center justify-between">
                            <span className="text-body">Visible to customers</span>
                            <div className="badge badge-success">Live</div>
                        </div>
                        <div className="mt-4 flex items-center justify-between">
                            <span className="text-body">Accepting messages</span>
                            <div className="badge badge-success">On</div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Home;
