import React from 'react';
import { MapPin, Clock, Globe, Phone, Tag } from 'lucide-react';

const Info = () => {
    return (
        <div className="flex-col max-w-4xl">
            <div className="flex items-center justify-between mb-6">
                <h1 className="text-h1">Business Information</h1>
                <button className="btn btn-primary">Save changes</button>
            </div>

            <div className="card" style={{ padding: '0' }}>
                <div style={{ padding: '24px', borderBottom: '1px solid var(--border-color)' }}>
                    <h2 className="card-title mb-4">Core Details</h2>
                    <div className="form-group">
                        <label className="form-label">Business Name</label>
                        <input type="text" className="form-control" defaultValue="Beta Softnet" />
                    </div>

                    <div className="form-group mb-0">
                        <label className="form-label">Primary Category</label>
                        <div className="flex items-center relative">
                            <Tag size={18} className="text-muted absolute" style={{ left: '14px' }} />
                            <input type="text" className="form-control" defaultValue="Software Company" style={{ paddingLeft: '40px' }} />
                        </div>
                    </div>
                </div>

                <div style={{ padding: '24px', borderBottom: '1px solid var(--border-color)' }}>
                    <h2 className="card-title mb-4">Contact & Location</h2>

                    <div className="form-group">
                        <label className="form-label">Address</label>
                        <div className="flex items-center relative">
                            <MapPin size={18} className="text-muted absolute" style={{ left: '14px' }} />
                            <input type="text" className="form-control" defaultValue="123 Tech Lane, Silicon Valley, CA 94025" style={{ paddingLeft: '40px' }} />
                        </div>
                    </div>

                    <div className="form-group">
                        <label className="form-label">Phone Phone</label>
                        <div className="flex items-center relative">
                            <Phone size={18} className="text-muted absolute" style={{ left: '14px' }} />
                            <input type="tel" className="form-control" defaultValue="(555) 123-4567" style={{ paddingLeft: '40px' }} />
                        </div>
                    </div>

                    <div className="form-group mb-0">
                        <label className="form-label">Website</label>
                        <div className="flex items-center relative">
                            <Globe size={18} className="text-muted absolute" style={{ left: '14px' }} />
                            <input type="url" className="form-control" defaultValue="https://betasoftnet.com" style={{ paddingLeft: '40px' }} />
                        </div>
                    </div>
                </div>

                <div style={{ padding: '24px' }}>
                    <div className="flex items-center justify-between mb-4">
                        <h2 className="card-title mb-0">Hours</h2>
                        <div className="badge badge-success">Open now</div>
                    </div>

                    <div className="flex-col gap-2">
                        {[
                            { day: 'Monday', hours: '9:00 AM – 6:00 PM' },
                            { day: 'Tuesday', hours: '9:00 AM – 6:00 PM' },
                            { day: 'Wednesday', hours: '9:00 AM – 6:00 PM' },
                            { day: 'Thursday', hours: '9:00 AM – 6:00 PM' },
                            { day: 'Friday', hours: '9:00 AM – 6:00 PM' },
                            { day: 'Saturday', hours: 'Closed' },
                            { day: 'Sunday', hours: 'Closed' }
                        ].map((schedule) => (
                            <div key={schedule.day} className="flex items-center py-2" style={{ borderBottom: '1px solid var(--bg-hover)' }}>
                                <div style={{ width: '120px', fontWeight: 500 }} className="text-body">{schedule.day}</div>
                                <div className="flex items-center gap-2 text-body">
                                    <Clock size={16} className="text-muted" />
                                    <span style={{ color: schedule.hours === 'Closed' ? 'var(--text-disabled)' : 'inherit' }}>{schedule.hours}</span>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Info;
