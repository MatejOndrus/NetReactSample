import React, { useState, useEffect } from 'react';
import { AuthContext } from './AuthContext';

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [email, setEmail] = useState<string>("");
    const [loading, setLoading] = useState<boolean>(true);

    useEffect(() => {
        refresh();
    }, []);

    return (
        <AuthContext.Provider value={{ loading, email, refresh }}>
            {children}
        </AuthContext.Provider>
    );

    async function refresh() {
        const response = await fetch("api/user/me");

        if (response.ok) {
            const data = await response.json();
            setEmail(data.email);
            setLoading(false);
            return;
        }

        if (response.status == 401) {
            setEmail("");
            setLoading(false);
            return;
        }
    };
};
