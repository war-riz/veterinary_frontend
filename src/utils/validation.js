// utils/validation.js

export const validateEmail = (email) => {
  if (!email) {
    return "Email is required";
  }
  
  const emailPattern = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
  if (!emailPattern.test(email)) {
    return "Please enter a valid email address";
  }
  
  return null;
};

export const validatePassword = (password) => {
  if (!password) {
    return "Password is required";
  }
  
  if (password.length < 8) {
    return "Password must be at least 8 characters long";
  }
  
  // Check for at least one uppercase letter
  if (!/[A-Z]/.test(password)) {
    return "Password must contain at least one uppercase letter";
  }
  
  // Check for at least one lowercase letter
  if (!/[a-z]/.test(password)) {
    return "Password must contain at least one lowercase letter";
  }
  
  // Check for at least one number
  if (!/\d/.test(password)) {
    return "Password must contain at least one number";
  }
  
  return null;
};

export const validateFullName = (full_name) => {
  if (!full_name) {
    return "Full name is required";
  }
  
  // Trim and normalize spaces
  const trimmedName = full_name.trim();
  
  if (trimmedName.length < 5) {
    return "Full name must be at least 5 characters long";
  }
  
  if (trimmedName.length > 50) {
    return "Full name must be less than 50 characters";
  }
  
  // Check for valid characters (only letters, spaces, hyphens, apostrophes)
  if (!/^[a-zA-Z\s\-']+$/.test(trimmedName)) {
    return "Full name can only contain letters, spaces, hyphens, and apostrophes";
  }
  
  // Split by spaces and filter out empty strings
  const nameParts = trimmedName.split(/\s+/).filter(part => part.length > 0);
  
  // Must have exactly 2 parts (first and last name)
  if (nameParts.length !== 2) {
    return "Please enter both first and last name separated by a single space";
  }
  
  // Each part must be at least 2 characters
  if (nameParts[0].length < 2 || nameParts[1].length < 2) {
    return "Both first and last name must be at least 2 characters long";
  }
  
  // Check that each part starts with a letter
  if (!/^[a-zA-Z]/.test(nameParts[0]) || !/^[a-zA-Z]/.test(nameParts[1])) {
    return "First and last name must start with a letter";
  }
  
  return null;
};

export const validatePhone = (phone) => {
  if (!phone) {
    return "Phone number is required";
  }
  
  // Remove all non-digit characters for validation
  const cleanPhone = phone.replace(/\D/g, '');
  
  if (cleanPhone.length < 10) {
    return "Phone number must be at least 10 digits";
  }
  
  if (cleanPhone.length > 15) {
    return "Phone number must be less than 15 digits";
  }
  
  return null;
};

export const validateRequired = (value, fieldName) => {
  if (!value || (typeof value === 'string' && value.trim() === '')) {
    return `${fieldName} is required`;
  }
  return null;
};

// Real-time validation for forms
export const getFieldErrors = (formData) => {
  const errors = {};
  
  // Validate email
  const emailError = validateEmail(formData.email);
  if (emailError) errors.email = emailError;
  
  // Validate username
  const usernameError = validateFullName(formData.full_name);
  if (usernameError) errors.username = usernameError;
  
  // Validate password
  const passwordError = validatePassword(formData.password);
  if (passwordError) errors.password = passwordError;
  
  // Validate phone
  const phoneError = validatePhone(formData.phone);
  if (phoneError) errors.phone = phoneError;
  
  // Validate role
  const roleError = validateRequired(formData.role, 'Role');
  if (roleError) errors.role = roleError;
  
  return errors;
};

// Format phone number for display
export const formatPhoneNumber = (phone) => {
  const cleaned = phone.replace(/\D/g, '');
  
  if (cleaned.length === 11 && cleaned.startsWith('1')) {
    // US format: +1 (123) 456-7890
    return `+1 (${cleaned.slice(1, 4)}) ${cleaned.slice(4, 7)}-${cleaned.slice(7)}`;
  } else if (cleaned.length === 10) {
    // US format without country code: (123) 456-7890
    return `(${cleaned.slice(0, 3)}) ${cleaned.slice(3, 6)}-${cleaned.slice(6)}`;
  }
  
  return phone; // Return as-is if not a standard format
};