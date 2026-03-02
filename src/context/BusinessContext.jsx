/* eslint-disable react-refresh/only-export-components */
import React, { createContext, useState, useContext, useEffect } from 'react';
import { useAuth } from './AuthContext';

const BusinessContext = createContext();

export const useBusinesses = () => useContext(BusinessContext);

// Mock data to start with if no businesses exist for test user
const MOCK_BUSINESSES = [
    { id: '1', name: 'Acme Corp', category: 'Retail', location: 'New York, NY' },
    { id: '2', name: 'Tech Solutions Inc', category: 'Software', location: 'San Francisco, CA' }
];

export const BusinessProvider = ({ children }) => {
    const { user } = useAuth();
    const [businesses, setBusinesses] = useState([]);
    const [selectedBusiness, setSelectedBusiness] = useState(null);

    useEffect(() => {
        if (user) {
            // In a real app, fetch from API. Here we mock it based on local storage
            const storedBusinesses = localStorage.getItem(`businesses_${user.email}`);
            if (storedBusinesses) {
                // eslint-disable-next-line react-hooks/set-state-in-effect
                setBusinesses(JSON.parse(storedBusinesses));
            } else {
                // Give demo user some businesses
                if (user.email === 'admin@admin.com' || user.email === 'test@example.com') {
                     
                    setBusinesses(MOCK_BUSINESSES);
                    localStorage.setItem(`businesses_${user.email}`, JSON.stringify(MOCK_BUSINESSES));
                } else {
                     
                    setBusinesses([]);
                }
            }
        } else {
             
            setBusinesses([]);
             
            setSelectedBusiness(null);
        }
    }, [user]);

    const addBusiness = (businessData) => {
        const newBusiness = { ...businessData, id: Date.now().toString() };
        const updatedBusinesses = [...businesses, newBusiness];
        setBusinesses(updatedBusinesses);
        if (user) {
            localStorage.setItem(`businesses_${user.email}`, JSON.stringify(updatedBusinesses));
        }
    };

    return (
        <BusinessContext.Provider value={{ businesses, selectedBusiness, setSelectedBusiness, addBusiness }}>
            {children}
        </BusinessContext.Provider>
    );
};
