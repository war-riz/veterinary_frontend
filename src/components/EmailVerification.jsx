"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import { verifyEmail as verifyEmailService, resendVerification as resendVerificationService } from "../services/authServices";

function EmailVerification() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const token = searchParams.get('token');
  
  const [verificationState, setVerificationState] = useState({
    loading: false,
    success: false,
    error: "",
    resendLoading: false,
    resendSuccess: false,
    resendError: ""
  });

  const [email, setEmail] = useState("");
  const [showResendForm, setShowResendForm] = useState(false);

  // Auto-verify if token is present in URL
  useEffect(() => {
    if (token) {
      verifyEmail(token);
    }
  }, [token]);

  const verifyEmail = async (verificationToken) => {
    setVerificationState(prev => ({ ...prev, loading: true, error: "" }));

    try {
      const data = await verifyEmailService(verificationToken);
      setVerificationState(prev => ({
        ...prev,
        loading: false,
        success: true,
        error: ""
      }));
      // Redirect to login after 3 seconds
      setTimeout(() => {
        router.push('/login');
      }, 2000);
    } catch (error) {
      setVerificationState(prev => ({
        ...prev,
        loading: false,
        error: error.detail || "Verification failed. Please try again."
      }));
      setShowResendForm(true);
    }
    };

  const resendVerification = async (e) => {
  e.preventDefault();
  
  if (!email) {
    setVerificationState(prev => ({
      ...prev,
      resendError: "Please enter your email address."
    }));
    return;
  }

  // Email validation
  const emailPattern = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
  if (!emailPattern.test(email)) {
    setVerificationState(prev => ({
      ...prev,
      resendError: "Please enter a valid email address."
    }));
    return;
  }

  setVerificationState(prev => ({
    ...prev,
    resendLoading: true,
    resendError: "",
    resendSuccess: false
  }));

  try {
    await resendVerificationService(email);
    
    setVerificationState(prev => ({
      ...prev,
      resendLoading: false,
      resendSuccess: true,
      resendError: ""
    }));
  } catch (error) {
    setVerificationState(prev => ({
      ...prev,
      resendLoading: false,
      resendError: error.detail || "Failed to resend verification email."
    }));
  }
};

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-500 to-purple-600 animate-gradient flex items-center justify-center">
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="bg-white p-8 rounded-2xl shadow-xl w-full max-w-md"
      >
        <div className="text-center">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mb-6"
          >
            {verificationState.loading ? (
              <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-100 rounded-full">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500"></div>
              </div>
            ) : verificationState.success ? (
              <div className="inline-flex items-center justify-center w-16 h-16 bg-green-100 rounded-full">
                <svg className="w-8 h-8 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                </svg>
              </div>
            ) : verificationState.error ? (
              <div className="inline-flex items-center justify-center w-16 h-16 bg-red-100 rounded-full">
                <svg className="w-8 h-8 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path>
                </svg>
              </div>
            ) : (
              <div className="inline-flex items-center justify-center w-16 h-16 bg-gray-100 rounded-full">
                <svg className="w-8 h-8 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path>
                </svg>
              </div>
            )}
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="text-2xl font-bold mb-4 text-gray-800"
          >
            {verificationState.loading ? "Verifying Email..." :
             verificationState.success ? "Email Verified!" :
             verificationState.error ? "Verification Failed" :
             "Email Verification"}
          </motion.h2>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="mb-6"
          >
            {verificationState.loading && (
              <p className="text-gray-600">
                Please wait while we verify your email address...
              </p>
            )}

            {verificationState.success && (
              <div>
                <p className="text-green-600 mb-2">
                  Your email has been successfully verified!
                </p>
                <p className="text-gray-600 text-sm">
                  You will be redirected to the login page in a few seconds.
                </p>
              </div>
            )}

            {verificationState.error && (
              <p className="text-red-600 mb-4">
                {verificationState.error}
              </p>
            )}

            {!token && !verificationState.loading && (
              <p className="text-gray-600">
                Please check your email for a verification link, or resend the verification email below.
              </p>
            )}
          </motion.div>

          {/* Resend Verification Form */}
          {(showResendForm || !token) && !verificationState.success && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.5 }}
            >
              <div className="border-t pt-6">
                <h3 className="text-lg font-semibold mb-4 text-gray-800">
                  Resend Verification Email
                </h3>
                
                <form onSubmit={resendVerification} className="text-left">
                  <div className="mb-4">
                    <label className="block text-sm font-semibold text-gray-600 mb-1">
                      Email Address
                    </label>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full px-4 py-2 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-green-500"
                      placeholder="Enter your email address"
                      disabled={verificationState.resendLoading}
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={verificationState.resendLoading}
                    className="w-full bg-blue-500 hover:bg-blue-600 text-white font-semibold py-2 rounded-xl transition duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {verificationState.resendLoading ? "Sending..." : "Resend Verification Email"}
                  </button>
                </form>

                {/* Resend Success Message */}
                {verificationState.resendSuccess && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mt-4 p-3 bg-green-50 border border-green-200 rounded-lg"
                  >
                    <p className="text-green-700 text-sm">
                      Verification email sent! Please check your inbox and spam folder.
                    </p>
                  </motion.div>
                )}

                {/* Resend Error Message */}
                {verificationState.resendError && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mt-4 p-3 bg-red-50 border border-red-200 rounded-lg"
                  >
                    <p className="text-red-700 text-sm">
                      {verificationState.resendError}
                    </p>
                  </motion.div>
                )}
              </div>
            </motion.div>
          )}

          {/* Navigation Links */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.6 }}
            className="mt-6 pt-4 border-t"
          >
            <p className="text-sm text-gray-500">
              <Link href="/login" className="text-blue-600 hover:underline mr-4">
                Back to Login
              </Link>
              {!verificationState.success && (
                <Link href="/register" className="text-blue-600 hover:underline">
                  Register New Account
                </Link>
              )}
            </p>
          </motion.div>
        </div>
      </motion.div>
    </div>
  );
}

export default EmailVerification;