// services/authServices.js - Updated to match your FastAPI structure
const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000';

// Helper function to handle API responses
const handleApiResponse = async (response) => {
  const contentType = response.headers.get('content-type');
  let data;
  
  if (contentType && contentType.includes('application/json')) {
    data = await response.json();
  } else {
    data = { message: await response.text() };
  }
  
  if (!response.ok) {
    // Handle FastAPI error format
    if (data.detail) {
      // If detail is an array (validation errors), format it
      if (Array.isArray(data.detail)) {
        const errorMessages = data.detail.map(err => err.msg || err.message || JSON.stringify(err));
        throw { detail: errorMessages.join(', '), status: response.status };
      }
      throw { detail: data.detail, status: response.status };
    } else if (data.message) {
      throw { detail: data.message, status: response.status };
    } else {
      throw { detail: `HTTP ${response.status}: ${response.statusText}`, status: response.status };
    }
  }
  
  return data;
};

// Helper function to get auth headers
const getAuthHeaders = (token) => ({
  'Content-Type': 'application/json',
  'Authorization': `Bearer ${token}`,
});

// Login user
export const loginUser = async (credentials) => {
  try {
    const response = await fetch(`${API_BASE_URL}/auth/login`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(credentials),
    });
    return await handleApiResponse(response);
  } catch (error) {
    console.error('Login service error:', error);
    throw error;
  }
};

// Register user
export const registerUser = async (userData) => {
  try {
    const response = await fetch(`${API_BASE_URL}/auth/register`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(userData),
    });
    return await handleApiResponse(response);
  } catch (error) {
    console.error('Registration service error:', error);
    throw error;
  }
};

// Function to verify email
export const verifyEmail = async (token) => {
  try {
    const response = await fetch(`${API_BASE_URL}/auth/verify-email`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ token }),
    });
    return await handleApiResponse(response);
  } catch (error) {
    console.error('Email verification service error:', error);
    throw error;
  }
};

// Function to resend verification email
export const resendVerification = async (email) => {
  try {
    const response = await fetch(`${API_BASE_URL}/auth/resend-verification`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ email }),
    });
    return await handleApiResponse(response);
  } catch (error) {
    console.error('Resend verification service error:', error);
    throw error;
  }
};

// Logout user
export const logoutUser = async () => {
  try {
    const token = localStorage.getItem('access_token');
    if (!token) {
      // If no token, consider it already logged out
      return { message: 'Already logged out' };
    }

    const response = await fetch(`${API_BASE_URL}/auth/logout`, {
      method: 'POST',
      headers: getAuthHeaders(token),
    });
    
    return await handleApiResponse(response);
  } catch (error) {
    console.error('Logout service error:', error);
    // Don't throw error for logout - we want to clear local storage anyway
    return { message: 'Logged out locally' };
  }
};

// Refresh access token - Updated to match your backend
export const refreshAccessToken = async (refreshToken) => {
  try {
    const response = await fetch(`${API_BASE_URL}/auth/refresh`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ refresh_token: refreshToken }),
    });
    return await handleApiResponse(response);
  } catch (error) {
    console.error('Token refresh service error:', error);
    throw error;
  }
};

// Verify token (for RouteGuard) - New endpoint
export const verifyToken = async (token) => {
  try {
    const response = await fetch(`${API_BASE_URL}/auth/verify-token`, {
      method: 'GET',
      headers: getAuthHeaders(token),
    });
    return await handleApiResponse(response);
  } catch (error) {
    console.error('Token verification service error:', error);
    throw error;
  }
};

// Change password
export const changePassword = async (currentPassword, newPassword, token) => {
  try {
    const response = await fetch(`${API_BASE_URL}/auth/change-password`, {
      method: 'POST',
      headers: getAuthHeaders(token),
      body: JSON.stringify({
        current_password: currentPassword,
        new_password: newPassword,
      }),
    });
    return await handleApiResponse(response);
  } catch (error) {
    console.error('Change password service error:', error);
    throw error;
  }
};

// Request password reset
export const requestPasswordReset = async (email) => {
  try {
    const response = await fetch(`${API_BASE_URL}/auth/forgot-password`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ email }),
    });
    return await handleApiResponse(response);
  } catch (error) {
    console.error('Password reset request service error:', error);
    throw error;
  }
};

// Reset password with token
export const resetPassword = async (token, newPassword) => {
  try {
    const response = await fetch(`${API_BASE_URL}/auth/reset-password`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        token,
        new_password: newPassword,
      }),
    });
    return await handleApiResponse(response);
  } catch (error) {
    console.error('Password reset service error:', error);
    throw error;
  }
};

// Get user profile
export const getUserProfile = async () => {
  try {
    const token = localStorage.getItem('access_token');
    if (!token) {
      throw new Error('No access token found');
    }

    const response = await fetch(`${API_BASE_URL}/auth/me`, {
      method: 'GET',
      headers: getAuthHeaders(token),
    });
    return await handleApiResponse(response);
  } catch (error) {
    console.error('Get user profile service error:', error);
    throw error;
  }
};

// Generic authenticated request helper
export const makeAuthenticatedRequest = async (endpoint, options = {}) => {
  try {
    const token = localStorage.getItem('access_token');
    if (!token) {
      throw new Error('No access token found');
    }

    const response = await fetch(`${API_BASE_URL}${endpoint}`, {
      ...options,
      headers: {
        ...getAuthHeaders(token),
        ...options.headers,
      },
    });

    return await handleApiResponse(response);
  } catch (error) {
    console.error(`Request to ${endpoint} failed:`, error);
    throw error;
  }
};



