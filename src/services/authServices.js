import axios from 'axios';

// Base URL for your FastAPI backend
const API_BASE_URL = process.env.NEXT_PUBLIC_BASE_API_URL || 'http://localhost:8000';

const apiClient = axios.create({
    baseURL: API_BASE_URL,
    headers: {
        'Content-Type': 'application/json',
    },
});

// Function to register a new user
export const registerUser = async (userData) => {
    try {
        const response = await apiClient.post('/auth/register', userData);
        return response.data;
    } catch (error) {
        throw error.response ? error.response.data : 'Registration failed';
    }
};

// Function to login user and retrieve tokens
export const loginUser = async (credentials) => {
    try {
        const response = await apiClient.post('/auth/login', credentials);
        return response.data;
    } catch (error) {
        throw error.response ? error.response.data : 'Login failed';
    }
};

// Function to verify email
export const verifyEmail = async (token) => {
    try {
        const response = await apiClient.post('/auth/verify-email', { token });
        return response.data;
    } catch (error) {
        throw error.response ? error.response.data : 'Email verification failed';
    }
};

// Function to resend verification email
export const resendVerification = async (email) => {
    try {
        const response = await apiClient.post('/auth/resend-verification', { email });
        return response.data;
    } catch (error) {
        throw error.response ? error.response.data : 'Resend verification failed';
    }
};

// Function to refresh access token
export const refreshAccessToken = async (refreshToken) => {
    try {
        const response = await apiClient.post('/auth/refresh', { refresh_token: refreshToken });
        return response.data;
    } catch (error) {
        throw error.response ? error.response.data : 'Token refresh failed';
    }
};

// Function to logout user
export const logoutUser = async () => {
    try {
        const response = await apiClient.post('/auth/logout');
        return response.data;
    } catch (error) {
        throw error.response ? error.response.data : 'Logout failed';
    }
};

// Change user password
export const changePassword = async (currentPassword, newPassword, accessToken) => {
    try {
        const response = await apiClient.post(
            '/auth/change-password',
            { current_password: currentPassword, new_password: newPassword },
            {
                headers: {
                    Authorization: `Bearer ${accessToken}`,
                },
            }
        );
        return response.data;
    } catch (error) {
        throw error.response ? error.response.data : 'Password change failed';
    }
};

// Request password reset link (forgot password)
export const requestPasswordReset = async (email) => {
    try {
        const response = await apiClient.post('/auth/forgot-password', { email });
        return response.data;
    } catch (error) {
        throw error.response ? error.response.data : 'Password reset request failed';
    }
};

// Reset user password with reset token
export const resetPassword = async (token, newPassword) => {
    try {
        const response = await apiClient.post('/auth/reset-password', { token, new_password: newPassword });
        return response.data;
    } catch (error) {
        throw error.response ? error.response.data : 'Password reset failed';
    }
};