import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useBusinesses } from '../../context/BusinessContext';

const AddBusiness = () => {
    const [name, setName] = useState('');
    const [category, setCategory] = useState('');
    const [location, setLocation] = useState('');
    const { addBusiness } = useBusinesses();
    const navigate = useNavigate();

    const handleSubmit = (e) => {
        e.preventDefault();
        addBusiness({ name, category, location });
        navigate('/businesses');
    };

    return (
        <div className="auth-container">
            <div className="card auth-card add-business-card">
                <div className="auth-header mb-4">
                    <h2 className="text-h1 text-center" style={{ fontWeight: 700 }}>Add New Business</h2>
                    <p className="text-secondary text-center mt-2" style={{ color: 'var(--text-secondary)' }}>Setup a new business profile in seconds.</p>
                </div>

                <form onSubmit={handleSubmit} className="auth-form">
                    <div className="form-group">
                        <label className="form-label">Business Name</label>
                        <input
                            type="text"
                            required
                            className="form-control"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            placeholder="e.g. Acme Corp"
                        />
                    </div>
                    <div className="form-group">
                        <label className="form-label">Category</label>
                        <input
                            type="text"
                            required
                            className="form-control"
                            value={category}
                            onChange={(e) => setCategory(e.target.value)}
                            placeholder="e.g. Retail, Software"
                        />
                    </div>
                    <div className="form-group mb-4">
                        <label className="form-label">Location</label>
                        <input
                            type="text"
                            required
                            className="form-control"
                            value={location}
                            onChange={(e) => setLocation(e.target.value)}
                            placeholder="e.g. New York, NY"
                        />
                    </div>
                    <div className="flex gap-4 mt-6 justify-between mt-4">
                        <button
                            type="button"
                            onClick={() => navigate('/businesses')}
                            className="btn btn-outline"
                            style={{ flex: 1, padding: '12px', fontSize: '15px' }}
                        >
                            Cancel
                        </button>
                        <button
                            type="submit"
                            className="btn btn-primary"
                            style={{ flex: 1, padding: '12px', fontSize: '15px' }}
                        >
                            Create Business
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default AddBusiness;
