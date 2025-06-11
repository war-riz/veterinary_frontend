'use client'

import { useState } from 'react';
import { motion } from 'framer-motion';
import AuthInput from './AuthInput';
import Link from 'next/link'; // Use Link from Next.js

function Register() {
  const [form, setForm] = useState({ email: '', username: '', password: '' });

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
        <AuthInput
          label="Email"
          type="email"
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
        />
        <AuthInput
          label="Username"
          type="text"
          value={form.username}
          onChange={(e) => setForm({ ...form, username: e.target.value })}
        />
        <AuthInput
          label="Password"
          type="password"
          value={form.password}
          onChange={(e) => setForm({ ...form, password: e.target.value })}
        />

        <button className="w-full bg-blue-500 hover:bg-pink-600 text-white font-semibold py-2 rounded-xl transition duration-300">
          Register
        </button>
        <p className="mt-4 text-sm text-center text-gray-500">
          Already have an account?{" "}
          <Link href="/" className="text-blue-600 hover:underline">
            Login
          </Link>{" "}
          {/* Fixed the 'to' prop to 'href' */}
        </p>
      </motion.div>
    </div>
  );
}

export default Register;
