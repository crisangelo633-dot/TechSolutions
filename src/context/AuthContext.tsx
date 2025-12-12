import React, { createContext, useContext, useState } from 'react';
import { SecurityProxy } from '../patterns/SecurityProxy';
import type { User, UserRole } from '../patterns/SecurityProxy';

interface AuthContextType {
    user: User | null;
    securityProxy: SecurityProxy | null;
    login: (role: UserRole) => void;
    logout: () => void;
    isAuthenticated: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [user, setUser] = useState<User | null>(null);
    const [securityProxy, setSecurityProxy] = useState<SecurityProxy | null>(null);

    const login = (role: UserRole) => {
        // Simulated login
        const newUser: User = {
            id: Math.random().toString(),
            name: role === 'admin' ? 'Carlos (Admin)' : 'Ana (Vendedora)',
            role: role
        };
        setUser(newUser);
        setSecurityProxy(new SecurityProxy(newUser));
    };

    const logout = () => {
        setUser(null);
        setSecurityProxy(null);
    };

    return (
        <AuthContext.Provider value={{ user, securityProxy, login, logout, isAuthenticated: !!user }}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => {
    const context = useContext(AuthContext);
    if (!context) throw new Error('useAuth must be used within AuthProvider');
    return context;
};
