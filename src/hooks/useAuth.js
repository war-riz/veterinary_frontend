import { useState, useEffect } from 'react';
import {
    loginUser,
    registerUser,
    logoutUser,
    refreshAccessToken,
    changePassword,
    requestPasswordReset,
    resetPassword,
} from '../services/authServices'; 

// Custom Hook for managing authentication state
const useAuth = () => {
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
        const storedAccessToken = localStorage.getItem('access_token');
        const storedRefreshToken = localStorage.getItem('refresh_token');
        const storedUser = localStorage.getItem('user');

        if (storedAccessToken && storedRefreshToken && storedUser) {
            try {
                const parsedUser = JSON.parse(storedUser);
                setAuthState({
                    isAuthenticated: true,
                    user: parsedUser,
                    accessToken: storedAccessToken,
                    refreshToken: storedRefreshToken,
                    loading: false,
                    error: null,
                });
            } catch (error) {
                // If parsing fails, clear invalid data
                localStorage.removeItem('access_token');
                localStorage.removeItem('refresh_token');
                localStorage.removeItem('user');
                setAuthState(prev => ({ ...prev, loading: false, error: null }));
            }
        } else {
            setAuthState(prev => ({ ...prev, loading: false, error: null }));
        }
    }, []);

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
            localStorage.setItem('user', JSON.stringify(data.user_data)); // Note: using user_data from backend

            setAuthState({
                isAuthenticated: true,
                user: data.user_data, // Note: using user_data from backend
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
            // Continue with local logout even if API fails
        } finally {
            // Always clear local storage and state
            localStorage.removeItem('access_token');
            localStorage.removeItem('refresh_token');
            localStorage.removeItem('user');

            setAuthState({
                isAuthenticated: false,
                user: null,
                accessToken: null,
                refreshToken: null,
                loading: false,
                error: null,
            });
        }
    };

    // Token refresh functionality
    const refreshToken = async () => {
        try {
            if (!authState.refreshToken) {
                throw new Error('No refresh token available');
            }
            
            const data = await refreshAccessToken(authState.refreshToken);
            localStorage.setItem('access_token', data.access_token);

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
            const errorMessage = error?.detail || error?.message || 'Password reset request failed';
            setPasswordState({
                loading: false,
                success: null,
                error: errorMessage,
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
            const errorMessage = error?.detail || error?.message || 'Password reset failed';
            setPasswordState({
                loading: false,
                success: null,
                error: errorMessage,
            });
            throw error;
        }
    };

    return {
        authState,
        registerState,
        passwordState,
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