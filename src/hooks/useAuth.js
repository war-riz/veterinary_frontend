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
        const storedUser = JSON.parse(localStorage.getItem('user'));

        if (storedAccessToken && storedRefreshToken && storedUser) {
            setAuthState({
                isAuthenticated: true,
                user: storedUser,
                accessToken: storedAccessToken,
                refreshToken: storedRefreshToken,
                loading: false,
                error: null,
            });
        } else {
            setAuthState({ loading: false, error: null });
        }
    }, []);

    // Register function
    const register = async (userData) => {
        setRegisterState({ ...registerState, loading: true, error: null, success: null });
        try {
            const response = await registerUser(userData); // Call the register API
            setRegisterState({
                loading: false,
                success: response.message, // Message from backend
                error: null,
            });
            return response; // Pass the response to the component for further use
        } catch (error) {
            // Handle the error based on the backend response
            setRegisterState({
                loading: false,
                success: null,
                error: error.response?.data?.detail || error.message, // Use the error message from backend
            });
        }
    };
    // Login functionality
    const login = async (credentials) => {
        try {
            setAuthState((prevState) => ({ ...prevState, loading: true }));
            const data = await loginUser(credentials);
            localStorage.setItem('access_token', data.access_token);
            localStorage.setItem('refresh_token', data.refresh_token);
            localStorage.setItem('user', JSON.stringify(data.user));

            setAuthState({
                isAuthenticated: true,
                user: data.user,
                accessToken: data.access_token,
                refreshToken: data.refresh_token,
                loading: false,
                error: null,
            });
        } catch (error) {
            setAuthState({ loading: false, error: error.message });
        }
    };

    // Logout functionality
    const logout = async () => {
        try {
            await logoutUser();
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
        } catch (error) {
            setAuthState({ loading: false, error: error.message });
        }
    };

    // Token refresh functionality
    const refreshToken = async () => {
        try {
            const data = await refreshAccessToken(authState.refreshToken);
            localStorage.setItem('access_token', data.access_token);

            setAuthState((prevState) => ({
                ...prevState,
                accessToken: data.access_token,
            }));
        } catch (error) {
            logout();
            setAuthState({ loading: false, error: error.message });
        }
    };

    // Password Change functionality
    const handleChangePassword = async (currentPassword, newPassword, accessToken) => {
        setPasswordState({ ...passwordState, loading: true, error: null });
        try {
            const response = await changePassword(currentPassword, newPassword, accessToken);
            setPasswordState({
                loading: false,
                success: 'Password changed successfully!',
                error: null,
            });
            return response;
        } catch (error) {
            setPasswordState({
                loading: false,
                success: null,
                error: error.message,
            });
        }
    };

    // Request password reset (Forgot password)
    const handlePasswordResetRequest = async (email) => {
        setPasswordState({ ...passwordState, loading: true, error: null });
        try {
            const response = await requestPasswordReset(email);
            setPasswordState({
                loading: false,
                success: 'If the email exists, a reset link has been sent.',
                error: null,
            });
            return response;
        } catch (error) {
            setPasswordState({
                loading: false,
                success: null,
                error: error.message,
            });
        }
    };

    // Reset password using token
    const handleResetPassword = async (token, newPassword) => {
        setPasswordState({ ...passwordState, loading: true, error: null });
        try {
            const response = await resetPassword(token, newPassword);
            setPasswordState({
                loading: false,
                success: 'Password reset successfully!',
                error: null,
            });
            return response;
        } catch (error) {
            setPasswordState({
                loading: false,
                success: null,
                error: error.message,
            });
        }
    };

    return {
        authState,
        registerState,
        register,
        login,
        logout,
        refreshToken,
        passwordState,
        handleChangePassword,
        handlePasswordResetRequest,
        handleResetPassword,
    };
};

export default useAuth;
