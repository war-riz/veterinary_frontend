"use client";

import React, { useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { Eye, EyeOff } from 'lucide-react';
import { motion } from 'framer-motion';
import { useAuthContext } from "./AuthProvider";

const ResetPassword = () => {
  const params = useSearchParams();
  const token = params.get('token');

  const { handleResetPassword, passwordState, clearPasswordState } = useAuthContext();

  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [validationError, setValidationError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setValidationError(''); // clear previous error
    clearPasswordState();
  
    if (password.length < 6) {
      setValidationError('Password must be at least 8 characters long.');
      return;
    }
  
    if (password !== confirmPassword) {
      setValidationError('Passwords do not match.');
      return;
    }
  
    if (!token) {
      setValidationError('Reset token is missing.');
      return;
    }
  
    try {
      await handleResetPassword(token, password);
      setPassword('');
      setConfirmPassword('');
      // Redirect to login after 3 seconds
      setTimeout(() => {
        router.push('/');
      }, 3000);
    } catch (err) {
      // error handled in passwordState
    }
  };


  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-pink-500 to-purple-600 animate-gradient p-4">
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="bg-white w-full max-w-md rounded-2xl shadow-xl p-8"
      >
        <div className="text-center">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mb-6"
          >
            {passwordState?.loading ? (
              <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-100 rounded-full">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500"></div>
              </div>
            ) : passwordState?.success ? (
              <div className="inline-flex items-center justify-center w-16 h-16 bg-green-100 rounded-full">
                <svg className="w-8 h-8 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                </svg>
              </div>
            ) : passwordState?.error ? (
              <div className="inline-flex items-center justify-center w-16 h-16 bg-red-100 rounded-full">
                <svg className="w-8 h-8 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </div>
            ) : (
              <div className="inline-flex items-center justify-center w-16 h-16 bg-gray-100 rounded-full">
                <svg className="w-8 h-8 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
              </div>
            )}
          </motion.div>

          <h2 className="text-2xl font-bold text-gray-800 mb-4">
            {passwordState?.loading
              ? 'Resetting Password...'
              : passwordState?.success
              ? 'Password Reset!'
              : passwordState?.error
              ? 'Reset Failed'
              : 'Reset Your Password'}
          </h2>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="relative">
            <label className="block text-sm font-semibold text-gray-600 mb-1">New Password</label>
            <input
              type={showPassword ? 'text' : 'password'}
              className="w-full px-4 py-2 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-purple-500"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
            <button
              type="button"
              onClick={() => setShowPassword((prev) => !prev)}
              className="absolute top-9 right-3 text-gray-500"
            >
              {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
            </button>
          </div>

          <div className="relative">
            <label className="block text-sm font-semibold text-gray-600 mb-1">Confirm Password</label>
            <input
              type={showConfirmPassword ? 'text' : 'password'}
              className="w-full px-4 py-2 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-purple-500"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              required
            />
            <button
              type="button"
              onClick={() => setShowConfirmPassword((prev) => !prev)}
              className="absolute top-9 right-3 text-gray-500"
            >
              {showConfirmPassword ? <EyeOff size={20} /> : <Eye size={20} />}
            </button>
          </div>

          <button
            type="submit"
            disabled={passwordState?.loading}
            className="w-full bg-purple-600 hover:bg-purple-700 text-white font-semibold py-2 rounded-xl transition duration-300 disabled:opacity-50"
          >
            {passwordState?.loading ? 'Resetting...' : 'Reset Password'}
          </button>

          {passwordState?.success && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-4 p-3 bg-green-50 border border-green-200 rounded-lg text-green-700 text-sm"
            >
              {passwordState.success}
            </motion.div>
          )}

          {passwordState?.error && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-4 p-3 bg-red-50 border border-red-200 rounded-lg text-red-600 text-sm"
            >
              {typeof passwordState.error === 'string'
                ? passwordState.error
                : 'Something went wrong. Please try again.'}
            </motion.div>
          )}

          {validationError && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-4 p-3 bg-red-50 border border-red-200 rounded-lg text-red-600 text-sm"
            >
              {validationError}
            </motion.div>
          )}

          {passwordState?.error?.toLowerCase().includes('token') && (
             <div className="text-center mt-6 text-sm text-gray-700">
               <p className="mb-2">Your reset link may be invalid or expired.</p>
               <a
                 href="/forgot-password"
                 className="text-purple-600 font-semibold hover:underline"
               >
                 Click here to request a new password reset email
               </a>
             </div>
           )}

        </form>
      </motion.div>
    </div>
  );
};

export default ResetPassword;
