"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { useRouter } from "next/navigation";
import AuthInput from "./AuthInput";
import useAuth from "../hooks/useAuth";

function Login() {
  const router = useRouter();
  const { login, authState } = useAuth();
  const [form, setForm] = useState({
    email: "",
    password: "",
    remember: false,
  });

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
          <AuthInput
            label="Password"
            type="password"
            value={form.password}
            onChange={(e) => setForm({ ...form, password: e.target.value })}
            required
          />

          <div className="flex items-center justify-between text-sm mb-4">
            <label className="flex items-center">
              <input
                type="checkbox"
                className="mr-2"
                checked={form.remember}
                onChange={(e) => setForm({ ...form, remember: e.target.checked })}
              />
              Remember me
            </label>
            <Link
              href="/forgot-password"
              className="text-blue-500 hover:underline"
            >
              Forgot password?
            </Link>
          </div>

          <button 
            type="submit"
            disabled={authState.loading}
            className={`w-full font-semibold py-2 rounded-xl transition duration-300 ${
              authState.loading 
                ? 'bg-gray-400 cursor-not-allowed' 
                : 'bg-blue-500 hover:bg-pink-600 text-white'
            }`}
          >
            {authState.loading ? 'Logging in...' : 'Login'}
          </button>
        </form>
        
        <p className="mt-4 text-sm text-center text-gray-500">
          Don't have an account?{" "}
          <Link href="/register" className="text-blue-600 hover:underline">
            Register
          </Link>
        </p>
      </motion.div>
    </div>
  );
}

export default Login;