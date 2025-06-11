"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import AuthInput from "./AuthInput";
import Link from "next/link"; // Use Link from Next.js
import useAuth from "../hooks/useAuth"; // Import your custom hook

function Register() {
  const { register, registerState } = useAuth(); // Use register function from useAuth hook
  const [form, setForm] = useState({
    email: "",
    username: "",
    password: "",
    phone: "",
    role: "user", // Default role is 'user'
  });
  const [formError, setFormError] = useState("");

  // Handle form submission for registration
  const handleSubmit = async (e) => {
    e.preventDefault();

    // Basic form validation
    if (
      !form.email ||
      !form.username ||
      !form.password ||
      !form.phone ||
      !form.role
    ) {
      setFormError("Please fill in all fields.");
      return;
    }

    // Validate email format
    const emailPattern = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    if (!emailPattern.test(form.email)) {
      setFormError("Please enter a valid email address.");
      return;
    }

    // Validate password strength (example: minimum 8 characters)
    if (form.password.length < 8) {
      setFormError("Password must be at least 8 characters long.");
      return;
    }

    // Clear any previous errors if validation passes
    setFormError("");

    const userData = {
      email: form.email,
      username: form.username,
      password: form.password,
      phone: form.phone,
      role: form.role,
    };

    await register(userData); // Call the register function from useAuth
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
          Create Account
        </h2>
        <form onSubmit={handleSubmit}>
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.1 }}
          >
            <AuthInput
              label="Email"
              type="email"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
            />
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.2 }}
          >
            <AuthInput
              label="Username"
              type="text"
              value={form.username}
              onChange={(e) => setForm({ ...form, username: e.target.value })}
            />
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.3 }}
          >
            <AuthInput
              label="Password"
              type="password"
              value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })}
            />
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.4 }}
          >
            <AuthInput
              label="Phone"
              type="text"
              value={form.phone}
              onChange={(e) => setForm({ ...form, phone: e.target.value })}
            />
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.5 }}
          >
            <AuthInput
              label="Role"
              type="text"
              value={form.role}
              onChange={(e) => setForm({ ...form, role: e.target.value })}
            />
          </motion.div>

          <motion.button
            type="submit"
            className="w-full bg-blue-500 hover:bg-pink-600 text-white font-semibold py-2 rounded-xl transition duration-300"
            disabled={registerState.loading} // Disable the button while loading
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.4, delay: 0.6 }}
          >
            {registerState.loading ? "Registering..." : "Register"}
          </motion.button>

          {/* Feedback messages */}
          {formError && (
            <motion.p
              className="text-red-500 text-center mt-4"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.4, delay: 0.7 }}
            >
              {formError}
            </motion.p>
          )}

          {registerState.error && (
            <motion.p
              className="text-red-500 text-center mt-4"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.4, delay: 0.7 }}
            >
              {registerState.error}
            </motion.p>
          )}

          {registerState.success && (
            <motion.p
              className="text-green-500 text-center mt-4"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.4, delay: 0.7 }}
            >
              {registerState.success}
            </motion.p>
          )}
        </form>

        <p className="mt-4 text-sm text-center text-gray-500">
          Already have an account?{" "}
          <Link href="/" className="text-blue-600 hover:underline">
            Login
          </Link>
        </p>
      </motion.div>
    </div>
  );
}

export default Register;
