import React, { createContext, useCallback, useContext, useEffect, useState } from "react";
import api, { setUnauthorizedHandler } from "../api/axios";

export interface User {
    _id: string;
    name: string;
    email: string;
    isEmailVerified?: boolean;
    createdAt?: string;
}

interface AuthActionResponse {
    user: User;
    message: string;
}

interface AuthContextType {
    user: User | null;
    isAuthenticated: boolean;
    loading: boolean;
    isLoading: boolean;
    login: (email: string, password: string) => Promise<User>;
    register: (
        name: string,
        email: string,
        password: string,
        confirmPassword: string
    ) => Promise<AuthActionResponse>;
    verifyEmail: (email: string, otp: string) => Promise<AuthActionResponse>;
    logout: () => Promise<void>;
    refreshUser: () => Promise<User | null>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [user, setUser] = useState<User | null>(null);
    const [loading, setLoading] = useState(true);

    const refreshUser = useCallback(async (): Promise<User | null> => {
        try {
            const { data } = await api.get("/api/auth/me");
            const currentUser = data?.user || null;
            setUser(currentUser);
            return currentUser;
        } catch {
            setUser(null);
            return null;
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        // Clean up any legacy token/user entries from localStorage
        localStorage.removeItem("token");
        localStorage.removeItem("user");

        setUnauthorizedHandler(() => {
            setUser(null);
        });

        void refreshUser();

        return () => {
            setUnauthorizedHandler(null);
        };
    }, [refreshUser]);

    const login = useCallback(async (email: string, password: string): Promise<User> => {
        const { data } = await api.post("/api/auth/login", { email, password });
        const authenticatedUser: User = data.user;
        setUser(authenticatedUser);
        return authenticatedUser;
    }, []);

    const register = useCallback(
        async (
            name: string,
            email: string,
            password: string,
            confirmPassword: string
        ): Promise<AuthActionResponse> => {
            const { data } = await api.post("/api/auth/register", {
                name,
                email,
                password,
                confirmPassword,
            });
            return { user: data.user, message: data.message };
        },
        []
    );

    const verifyEmail = useCallback(
        async (email: string, otp: string): Promise<AuthActionResponse> => {
            const { data } = await api.post("/api/auth/verify-email", {
                email,
                otp,
            });
            const authenticatedUser: User = data.user;
            setUser(authenticatedUser);
            return { user: authenticatedUser, message: data.message };
        },
        []
    );

    const logout = useCallback(async (): Promise<void> => {
        try {
            await api.post("/api/auth/logout");
        } finally {
            setUser(null);
        }
    }, []);

    return (
        <AuthContext.Provider
            value={{
                user,
                isAuthenticated: Boolean(user),
                loading,
                isLoading: loading,
                login,
                register,
                verifyEmail,
                logout,
                refreshUser,
            }}
        >
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => {
    const context = useContext(AuthContext);
    if (context === undefined) {
        throw new Error("useAuth must be used within an AuthProvider");
    }
    return context;
};
