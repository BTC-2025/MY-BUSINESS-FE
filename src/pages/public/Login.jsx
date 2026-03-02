import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

const Login = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const { login } = useAuth();
    const navigate = useNavigate();

    const handleSubmit = (e) => {
        e.preventDefault();
        login({ email, name: 'Admin User' });
        navigate('/businesses');
    };

    return (
        <div className="auth-container">
            <div className="auth-header">
                <h2 className="text-h2 auth-title">Sign in to your account</h2>
            </div>

            <div className="auth-card-wrapper">
                <div className="card auth-card">
                    <form className="auth-form" onSubmit={handleSubmit}>
                        <div className="form-group">
                            <label className="form-label">Email address</label>
                            <input
                                type="email"
                                required
                                className="form-control"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                            />
                        </div>
                        <div className="form-group mb-4">
                            <label className="form-label">Password</label>
                            <input
                                type="password"
                                required
                                className="form-control"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                            />
                        </div>
                        <button
                            type="submit"
                            className="btn btn-primary w-full mt-4 flex justify-center w-full"
                            style={{ padding: '12px 24px', fontSize: '15px' }}
                        >
                            Sign in
                        </button>
                    </form>
                    <div className="auth-footer mt-4 text-center mt-4">
                        <Link to="/register" className="auth-link">
                            Don't have an account? Sign up
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Login;
