"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { useRouter } from "next/navigation";
import AuthInput from "./AuthInput";
import { useAuthContext } from "./AuthProvider";

function Login() {
  const router = useRouter();
  const { login, authState } = useAuthContext();
  const [form, setForm] = useState({
    email: "",
    password: "",
    remember: false,
  });
  const [showPassword, setShowPassword] = useState(false);

  // Redirect if already authenticated
  useEffect(() => {
    if (authState.isAuthenticated) {
      router.push("/dashboard"); // or wherever you want to redirect
    }
  }, [authState.isAuthenticated, router]);

  const handleLogin = async (e) => {
    e.preventDefault();

    // Basic validation
    if (!form.email || !form.password) {
      return;
    }

    try {
      await login({
        email: form.email,
        password: form.password,
      });
      // The useAuth hook handles token storage and state updates
      // Redirect will happen via useEffect when authState.isAuthenticated becomes true
    } catch (error) {
      console.error("Login error:", error);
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
        <h2 className="text-2xl font-bold text-center mb-6 text-gray-800">
          Welcome Back
        </h2>

        {authState.error && (
            <div className="mb-4 p-3 bg-red-100 border border-red-400 text-red-700 rounded">
              {authState.error}
            </div>
          )}
        
        <form onSubmit={handleLogin}>
          <AuthInput
            label="Email"
            type="email"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            required
          />
          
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
                onChange={(e) => setForm({ ...form, password: e.target.value })}
                className="w-full px-4 py-2 pr-12 text-gray-900 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-green-500 hover:border-gray-400 transition-colors duration-200"
                placeholder="Enter your password"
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
          </div>

          <div className="flex items-center justify-between text-sm mb-6">
            {/* Custom styled checkbox */}
            <label className="flex items-center cursor-pointer">
              <div className="relative">
                <input
                  type="checkbox"
                  className="sr-only"
                  checked={form.remember}
                  onChange={(e) => setForm({ ...form, remember: e.target.checked })}
                />
                <div className={`w-4 h-4 rounded border-2 flex items-center justify-center transition-colors duration-200 ${
                  form.remember 
                    ? 'bg-blue-500 border-blue-500' 
                    : 'border-gray-300 hover:border-gray-400'
                }`}>
                  {form.remember && (
                    <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7"></path>
                    </svg>
                  )}
                </div>
              </div>
              <span className="ml-2 text-gray-700 select-none">Remember me</span>
            </label>
            <Link
              href="/forgot-password"
              className="text-blue-500 hover:underline font-medium"
            >
              Forgot password?
            </Link>
          </div>

          <button 
            type="submit"
            disabled={authState.loading}
            className={`w-full font-semibold py-3 rounded-xl transition duration-300 ${
              authState.loading 
                ? 'bg-gray-400 cursor-not-allowed text-white' 
                : 'bg-blue-500 hover:bg-pink-600 text-white'
            }`}
          >
            {authState.loading ? 'Logging in...' : 'Login'}
          </button>
        </form>
        
        <p className="mt-6 text-sm text-center text-gray-500">
          Don't have an account?{" "}
          <Link href="/register" className="text-blue-600 hover:underline font-semibold">
            Register
          </Link>
        </p>
      </motion.div>
    </div>
  );
}

export default Login;