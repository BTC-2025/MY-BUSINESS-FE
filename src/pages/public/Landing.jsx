import React from 'react';
import { Link } from 'react-router-dom';

const Landing = () => {
    return (
        <div className="landing-container">
            <div className="landing-content">
                <h1 className="landing-title">
                    Manage Your Business Profile
                </h1>
                <p className="landing-subtitle">
                    A single platform to build your online presence, connect with customers, and grow your business.
                </p>
                <div className="landing-actions">
                    <Link
                        to="/register"
                        className="btn btn-primary landing-btn"
                    >
                        Get Started
                    </Link>
                    <Link
                        to="/login"
                        className="btn btn-outline landing-btn"
                    >
                        Sign In
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default Landing;
