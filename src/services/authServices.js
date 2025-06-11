import axios from 'axios';

// Base URL for your FastAPI backend
const API_BASE_URL = process.env.NEXT_PUBLIC_BASE_API_URL  || 'http://localhost:8000';

const apiClient = axios.create({
    baseURL: API_BASE_URL,
    headers: {
        'Content-Type': 'application/json',
    },
});

// Function to register a new user
export const registerUser = async (userData) => {
    try {
        const response = await apiClient.post(`${API_BASE_URL}/auth/register', userData);
        return response.data;
    } catch (error) {
        throw error.response ? error.response.data : 'Registration failed';
    }
};

// Function to login user and retrieve tokens
export const loginUser = async (credentials) => {
    try {
        const response = await apiClient.post('/login', credentials);
        return response.data;
    } catch (error) {
        throw error.response ? error.response.data : 'Login failed';
    }
};

// Function to verify email
export const verifyEmail = async (token) => {
    try {
        const response = await apiClient.post('/verify-email', { token });
        return response.data;
    } catch (error) {
        throw error.response ? error.response.data : 'Email verification failed';
    }
};

// Function to refresh access token
export const refreshAccessToken = async (refreshToken) => {
    try {
        const response = await apiClient.post('/refresh', { refresh_token: refreshToken });
        return response.data;
    } catch (error) {
        throw error.response ? error.response.data : 'Token refresh failed';
    }
};

// Function to logout user
export const logoutUser = async () => {
    try {
        const response = await apiClient.post('/logout');
        return response.data;
    } catch (error) {
        throw error.response ? error.response.data : 'Logout failed';
    }
};
