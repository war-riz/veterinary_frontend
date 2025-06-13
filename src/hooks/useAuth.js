// hooks/useAuth.js - Simplified version focusing on functionality
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import {
    loginUser,
    registerUser,
    logoutUser,
    refreshAccessToken,
    changePassword,
    requestPasswordReset,
    resetPassword,
} from '../services/authServices'; 

// Utility function to set cookies (removed unused httpOnly parameter)
const setCookie = (name, value, days = 7) => {
    const expires = new Date();
    expires.setTime(expires.getTime() + (days * 24 * 60 * 60 * 1000));
    
    let cookieString = `${name}=${value}; expires=${expires.toUTCString()}; path=/; SameSite=Strict`;
    
    if (process.env.NODE_ENV === 'production') {
        cookieString += '; Secure';
    }
    
    document.cookie = cookieString;
};

// Utility function to remove cookies
const removeCookie = (name) => {
    document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:01 GMT; path=/; SameSite=Strict`;
};

// Custom Hook for managing authentication state
const useAuth = () => {
    const router = useRouter();
    
    const [authState, setAuthState] = useState({
        isAuthenticated: false,
        user: null,
        accessToken: null,
        refreshToken: null,
        loading: true,
        error: null,
    });

    const [passwordState, setPasswordState] = useState({
        loading: false,
        error: null,
        success: null,
    });

    const [registerState, setRegisterState] = useState({
        loading: false,
        error: null,
        success: null,
    });

    // Load auth state from localStorage if available
    useEffect(() => {
        const initializeAuth = () => {
            const storedAccessToken = localStorage.getItem('access_token');
            const storedRefreshToken = localStorage.getItem('refresh_token');
            const storedUser = localStorage.getItem('user');

            if (storedAccessToken && storedRefreshToken && storedUser) {
                try {
                    const parsedUser = JSON.parse(storedUser);
                    
                    // Set cookies for middleware
                    setCookie('access_token', storedAccessToken);
                    setCookie('refresh_token', storedRefreshToken);
                    
                    setAuthState({
                        isAuthenticated: true,
                        user: parsedUser,
                        accessToken: storedAccessToken,
                        refreshToken: storedRefreshToken,
                        loading: false,
                        error: null,
                    });
                } catch (error) {
                    console.error('Error parsing stored user data:', error);
                    // If parsing fails, clear invalid data
                    clearAuthData();
                }
            } else {
                setAuthState(prev => ({ ...prev, loading: false }));
            }
        };

        initializeAuth();
    }, []);

    // Helper function to clear all auth data
    const clearAuthData = () => {
        localStorage.removeItem('access_token');
        localStorage.removeItem('refresh_token');
        localStorage.removeItem('user');
        removeCookie('access_token');
        removeCookie('refresh_token');
        
        setAuthState({
            isAuthenticated: false,
            user: null,
            accessToken: null,
            refreshToken: null,
            loading: false,
            error: null,
        });
    };

    // Register function
    const register = async (userData) => {
        setRegisterState({ loading: true, error: null, success: null });
        try {
            const response = await registerUser(userData);
            setRegisterState({
                loading: false,
                success: response.message,
                error: null,
            });
            return response;
        } catch (error) {
            const errorMessage = error?.detail || error?.message || 'Registration failed';
            setRegisterState({
                loading: false,
                success: null,
                error: errorMessage,
            });
            throw error;
        }
    };

    // Login functionality
    const login = async (credentials) => {
        setAuthState(prevState => ({ ...prevState, loading: true, error: null }));
        try {
            const data = await loginUser(credentials);
            
            // Store tokens and user data
            localStorage.setItem('access_token', data.access_token);
            localStorage.setItem('refresh_token', data.refresh_token);
            localStorage.setItem('user', JSON.stringify(data.user_data));

            // Set cookies for middleware
            setCookie('access_token', data.access_token);
            setCookie('refresh_token', data.refresh_token);

            setAuthState({
                isAuthenticated: true,
                user: data.user_data,
                accessToken: data.access_token,
                refreshToken: data.refresh_token,
                loading: false,
                error: null,
            });
            
            return data;
        } catch (error) {
            const errorMessage = error?.detail || error?.message || 'Login failed';
            setAuthState(prevState => ({ 
                ...prevState, 
                loading: false, 
                error: errorMessage,
                isAuthenticated: false 
            }));
            throw error;
        }
    };

    // Logout functionality
    const logout = async () => {
        try {
            await logoutUser();
        } catch (error) {
            console.warn('Logout API call failed:', error);
        } finally {
            clearAuthData();
            router.push('/login');
        }
    };

    // Token refresh functionality
    const refreshToken = async () => {
        try {
            if (!authState.refreshToken) {
                throw new Error('No refresh token available');
            }
            
            const data = await refreshAccessToken(authState.refreshToken);
            
            // Update localStorage
            localStorage.setItem('access_token', data.access_token);
            setCookie('access_token', data.access_token);

            setAuthState(prevState => ({
                ...prevState,
                accessToken: data.access_token,
            }));
            
            return data;
        } catch (error) {
            console.error('Token refresh failed:', error);
            await logout();
            throw error;
        }
    };

    // Password Change functionality
    const handleChangePassword = async (currentPassword, newPassword) => {
        setPasswordState({ loading: true, error: null, success: null });
        try {
            const response = await changePassword(currentPassword, newPassword, authState.accessToken);
            setPasswordState({
                loading: false,
                success: 'Password changed successfully!',
                error: null,
            });
            return response;
        } catch (error) {
            const errorMessage = error?.detail || error?.message || 'Password change failed';
            setPasswordState({
                loading: false,
                success: null,
                error: errorMessage,
            });
            throw error;
        }
    };

    // Request password reset (Forgot password)
    const handlePasswordResetRequest = async (email) => {
        setPasswordState({ loading: true, error: null, success: null });
        try {
            const response = await requestPasswordReset(email);
            setPasswordState({
                loading: false,
                success: 'If the email exists, a reset link has been sent.',
                error: null,
            });
            return response;
        } catch (error) {
            let message = 'Password reset request failed';
            if (Array.isArray(error.detail)) {
                message = error.detail.map(err => err.msg).join(', ');
            } else if (error?.detail) {
                message = error.detail;
            } else if (error?.message) {
                message = error.message;
            }

            setPasswordState({
                loading: false,
                success: null,
                error: message,
            });
            throw error;
        }
    };

    // Reset password using token
    const handleResetPassword = async (token, newPassword) => {
        setPasswordState({ loading: true, error: null, success: null });
        try {
            const response = await resetPassword(token, newPassword);
            setPasswordState({
                loading: false,
                success: 'Password reset successfully!',
                error: null,
            });
            return response;
        } catch (error) {
            let errorMessage = 'Password reset request failed';
            if (Array.isArray(error?.detail)) {
                errorMessage = error.detail.map(err => err.msg).join(', ');
            } else if (typeof error?.detail === 'string') {
                errorMessage = error.detail;
            } else if (error?.message) {
                errorMessage = error.message;
            }

            setPasswordState({
                loading: false,
                success: null,
                error: errorMessage,
            });
            throw error;
        }
    };

    // Clear method
    const clearPasswordState = () => {
        setPasswordState({ loading: false, success: null, error: null });
    };

    return {
        authState,
        registerState,
        passwordState,
        clearPasswordState,
        register,
        login,
        logout,
        refreshToken,
        handleChangePassword,
        handlePasswordResetRequest,
        handleResetPassword,
    };
};

export default useAuth;