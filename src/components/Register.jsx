"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import AuthInput from "./AuthInput";
import Link from "next/link";
import { useAuthContext } from "./AuthProvider";
import { getFieldErrors, formatPhoneNumber } from "../utils/validation";

function Register() {
  const { register, registerState } = useAuthContext();
  const [form, setForm] = useState({
    full_name: '',
    email: '',
    password: '',
    phone: '',
    role: 'pet_owner',
  });
  
  const [fieldErrors, setFieldErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [registrationSuccess, setRegistrationSuccess] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  // Real-time validation
  useEffect(() => {
    const errors = getFieldErrors(form);
    setFieldErrors(errors);
  }, [form]);

  // Handle input changes
const handleInputChange = (field, value) => {
  let processedValue = value;
  
  // Format phone number as user types
  if (field === 'phone') {
    processedValue = formatPhoneNumber(value);
  }
  
  setForm(prev => ({ ...prev, [field]: processedValue }));
  
  // Mark field as touched
  if (!touched[field]) {
    setTouched(prev => ({ ...prev, [field]: true }));
  }
};

  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();

    // Mark all fields as touched
    const allTouched = Object.keys(form).reduce((acc, key) => {
      acc[key] = true;
      return acc;
    }, {});
    setTouched(allTouched);

    // Check for any validation errors
    const errors = getFieldErrors(form);
    if (Object.keys(errors).length > 0) {
      return; // Don't submit if there are validation errors
    }

    const userData = {
      email: form.email,
      full_name: form.full_name,
      password: form.password,
      phone: form.phone,
      role: form.role,
    };

    try {
      const success = await register(userData);
      
      if (success && !registerState.error) {
        setRegistrationSuccess(true);
      }
    } catch (error) {
      console.error("Registration error:", error);
    }
  };

  // Success screen after registration
  if (registrationSuccess || registerState.success) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-pink-500 to-purple-600 animate-gradient flex items-center justify-center">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="bg-white p-8 rounded-2xl shadow-xl w-full max-w-md text-center"
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mb-6"
          >
            <div className="inline-flex items-center justify-center w-16 h-16 bg-green-100 rounded-full">
              <svg className="w-8 h-8 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path>
              </svg>
            </div>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="text-2xl font-bold mb-4 text-gray-800"
          >
            Registration Successful!
          </motion.h2>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="mb-6"
          >
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-4">
              <p className="text-blue-800 font-semibold mb-2">
                📧 Verification Email Sent
              </p>
              <p className="text-blue-700 text-sm mb-2">
                We've sent a verification email to:
              </p>
              <p className="font-mono text-sm text-gray-600 bg-white px-3 py-2 rounded border">
                {form.email}
              </p>
            </div>
            
            <div className="text-left text-sm text-gray-600 space-y-2">
              <p className="flex items-start">
                <span className="text-green-500 mr-2 mt-0.5">✓</span>
                Check your inbox for the verification email
              </p>
              <p className="flex items-start">
                <span className="text-green-500 mr-2 mt-0.5">✓</span>
                Click the verification link in the email
              </p>
              <p className="flex items-start">
                <span className="text-green-500 mr-2 mt-0.5">✓</span>
                Return to login once verified
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.5 }}
            className="space-y-3"
          >
            <Link
              href="/verify-email"
              className="block w-full bg-blue-500 hover:bg-blue-600 text-white font-semibold py-3 rounded-xl transition duration-300 text-center"
            >
              Verify Email Now
            </Link>
            
            <Link
              href="/login"
              className="block w-full bg-gray-100 hover:bg-gray-200 text-gray-700 font-semibold py-3 rounded-xl transition duration-300 text-center"
            >
              Back to Login
            </Link>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.6 }}
            className="mt-6 pt-4 border-t"
          >
            <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-3">
              <p className="text-xs text-yellow-800">
                <strong>Didn't receive the email?</strong><br/>
                Check your spam/junk folder or use the verification page to resend it.
              </p>
            </div>
          </motion.div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-500 to-purple-600 animate-gradient flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="bg-white p-8 rounded-2xl shadow-xl w-full max-w-md"
      >
        <h2 className="text-2xl font-bold text-center mb-6 text-gray-800">
          Create Account
        </h2>
        
        {/* Progress indicator */}
        <div className="mb-6">
          <div className="flex items-center justify-center space-x-2 text-sm text-gray-500">
            <div className="flex items-center">
              <div className="w-6 h-6 bg-blue-500 text-white rounded-full flex items-center justify-center text-xs font-bold">
                1
              </div>
              <span className="ml-2">Account Details</span>
            </div>
            <div className="w-8 h-px bg-gray-300"></div>
            <div className="flex items-center">
              <div className="w-6 h-6 bg-gray-300 text-gray-500 rounded-full flex items-center justify-center text-xs font-bold">
                2
              </div>
              <span className="ml-2">Email Verification</span>
            </div>
          </div>
        </div>

        <form onSubmit={handleSubmit} noValidate>
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.1 }}
          >
            <AuthInput
              label="Email Address"
              type="email"
              value={form.email}
              onChange={(e) => handleInputChange('email', e.target.value)}
              error={touched.email ? fieldErrors.email : null}
              placeholder="Enter your email address"
              required
            />
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.2 }}
          >
            <AuthInput
              label="Full Name"
              type="text"
              value={form.full_name}
              onChange={(e) => handleInputChange('full_name', e.target.value)}
              error={touched.full_name ? fieldErrors.full_name : null}
              placeholder="Choose a friendly full name"
              helperText="Full name can only contain letters, spaces, hyphens, and apostrophes"
              required
            />
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.3 }}
          >
            {/* Password field with toggle */}
            <div className="mb-4">
              <label className="block text-sm font-semibold text-gray-600 mb-1">
                Password
                <span className="text-red-500 ml-1">*</span>
              </label>
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  value={form.password}
                  onChange={(e) => handleInputChange('password', e.target.value)}
                  className={`w-full px-4 py-2 pr-12 text-gray-900 rounded-xl border transition-colors duration-200 focus:outline-none focus:ring-2 ${
                    touched.password && fieldErrors.password
                      ? 'border-red-300 focus:ring-red-500 bg-red-50'
                      : 'border-gray-300 focus:ring-green-500 hover:border-gray-400 bg-white hover:bg-gray-50'
                  }`}
                  placeholder="Create a strong password"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-400 hover:text-gray-600"
                >
                  {showPassword ? (
                    <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.878 9.878L3 3m6.878 6.878L21 21"></path>
                    </svg>
                  ) : (
                    <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"></path>
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"></path>
                    </svg>
                  )}
                </button>
              </div>
              
              {/* Helper text */}
              {!touched.password || !fieldErrors.password ? (
                <p className="text-xs text-gray-500 mt-1">
                  Min 8 chars with uppercase, lowercase, and number
                </p>
              ) : null}
              
              {/* Error message */}
              {touched.password && fieldErrors.password && (
                <p className="text-xs text-red-600 mt-1 flex items-center">
                  <svg className="w-3 h-3 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                  </svg>
                  {fieldErrors.password}
                </p>
              )}
            </div>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.4 }}
          >
            <AuthInput
              label="Phone Number"
              type="tel"
              value={form.phone}
              onChange={(e) => handleInputChange('phone', e.target.value)}
              error={touched.phone ? fieldErrors.phone : null}
              placeholder="Enter your phone number"
              required
            />
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.5 }}
          >
            <div className="mb-4">
              <label className="block text-sm font-semibold text-gray-600 mb-1">
                Account Type
                <span className="text-red-500 ml-1">*</span>
              </label>
              <select
                value={form.role}
                onChange={(e) => handleInputChange('role', e.target.value)}
                className="w-full px-4 py-2 text-gray-900 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-green-500 hover:border-gray-400 transition-colors duration-200"
              >
                <option value="pet_owner">Pet User</option>
                <option value="veterinarian">Veterinarian</option>
                <option value="staff">Staff</option>
              </select>
            </div>
          </motion.div>

          <motion.button
            type="submit"
            className="w-full bg-blue-500 hover:bg-pink-600 text-white font-semibold py-3 rounded-xl transition duration-300 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center"
            disabled={registerState.loading || Object.keys(fieldErrors).length > 0}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.4, delay: 0.6 }}
          >
            {registerState.loading ? (
              <>
                <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                Creating Account...
              </>
            ) : (
              "Create Account"
            )}
          </motion.button>

          {/* Backend Error Messages */}
          {registerState.error && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.1 }}
              className="mt-4 p-3 bg-red-50 border border-red-200 rounded-lg"
            >
              <p className="text-red-700 text-sm flex items-center">
                <svg className="w-4 h-4 mr-2 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                </svg>
                {registerState.error}
              </p>
            </motion.div>
          )}
        </form>

        <p className="mt-6 text-sm text-center text-gray-500">
          Already have an account?{" "}
          <Link href="/login" className="text-blue-600 hover:underline font-semibold">
            Sign In
          </Link>
        </p>
      </motion.div>
    </div>
  );
}

export default Register;