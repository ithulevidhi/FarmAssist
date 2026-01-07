import React, { createContext, useState, useContext } from 'react';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(() => {
        const saved = localStorage.getItem('farmassist_user');
        return saved ? JSON.parse(saved) : null;
    });

    const login = (username, password) => {
        // Hardcoded credentials for Demo
        let userData = null;
        if (username === 'farmer' && password === 'pass123') {
            userData = { name: 'Rajesh Kumar', role: 'farmer', location: 'Pune, MH' };
        } else if (username === 'vendor' && password === 'pass123') {
            userData = { name: 'Fresh Mart Ltd', role: 'vendor', location: 'Mumbai, MH' };
        }

        if (userData) {
            setUser(userData);
            localStorage.setItem('farmassist_user', JSON.stringify(userData));
            return true;
        }
        return false;
    };

    const logout = () => {
        setUser(null);
        localStorage.removeItem('farmassist_user');
    };

    return (
        <AuthContext.Provider value={{ user, login, logout }}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => useContext(AuthContext);
