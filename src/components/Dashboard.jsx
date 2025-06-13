"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { useAuthContext } from "./AuthProvider";

function DevelopmentDashboard() {
  const [currentTime, setCurrentTime] = useState(new Date());
  const { authState, logout } = useAuthContext();
    const user = authState.user || {
      name: "John Doe",
      email: "john@example.com", 
      role: "pet_owner"
    };

  // Update time every minute
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 60000);
    return () => clearInterval(timer);
  }, []);

  const handleLogout = async () => {
  try {
    await logout();
    // Optional: redirect to /login page
    window.location.href = '/login';
  } catch (error) {
    console.error('Logout failed:', error);
  }
};

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.5
      }
    }
  };

  return (
    <div className="h-screen bg-gradient-to-br from-pink-500 to-purple-600 animate-gradient flex flex-col">
      {/* Header */}
      <motion.header 
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6 }}
        className="bg-white/10 backdrop-blur-md border-b border-white/20 flex-shrink-0"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"></path>
                </svg>
              </div>
              <h1 className="text-xl font-bold text-white">PetCare Dashboard</h1>
            </div>
            
            <div className="flex items-center space-x-4">
              <div className="text-white/80 text-sm">
                {currentTime.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
              </div>
              <div className="flex items-center space-x-2">
                  <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center">
                    <span className="text-white text-sm font-semibold">
                      {user.name.split(' ').map(n => n[0]).join('')}
                    </span>
                  </div>
                  <span className="text-white text-sm font-medium hidden sm:block">
                    {user.name}
                  </span>
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={handleLogout}
                    className="ml-2 bg-white/20 hover:bg-white/30 text-white px-3 py-1 rounded-lg text-sm font-medium transition-colors duration-200"
                  >
                    Logout
                  </motion.button>
                </div>
            </div>
          </div>
        </div>
      </motion.header>

      {/* Main Content */}
      <main className="flex-1 overflow-auto flex items-center justify-center py-6">
        <div className="w-full max-w-4xl mx-auto px-4 sm:px-6">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="grid gap-6 lg:grid-cols-2 auto-rows-min"
          >
            {/* Welcome Card */}
            <motion.div
              variants={itemVariants}
              className="lg:col-span-2 bg-white/90 backdrop-blur-sm rounded-2xl p-8 shadow-xl"
            >
              <div className="text-center">
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ duration: 0.5, delay: 0.2 }}
                  className="inline-block mb-6"
                >
                  <div className="w-20 h-20 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center mx-auto">
                    <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2M5 21H3m14 0V9a2 2 0 00-2-2H9a2 2 0 00-2 2v12m8 0V9"></path>
                    </svg>
                  </div>
                </motion.div>
                
                <h2 className="text-3xl font-bold text-gray-800 mb-4">
                  Welcome to PetCare, {user.name.split(' ')[0]}! 👋
                </h2>
                
                <p className="text-lg text-gray-600 mb-6 max-w-2xl mx-auto">
                  Thank you for joining our community! We're excited to have you on board as we build something amazing together.
                </p>
              </div>
            </motion.div>

            {/* Development Notice */}
            <motion.div
              variants={itemVariants}
              className="bg-gradient-to-r from-orange-400 to-red-500 rounded-2xl p-6 text-white shadow-xl"
            >
              <div className="flex items-start space-x-3">
                <div className="flex-shrink-0">
                  <svg className="w-7 h-7 text-white/90" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L4.082 16.5c-.77.833.192 2.5 1.732 2.5z"></path>
                  </svg>
                </div>
                <div>
                  <h3 className="text-xl font-bold mb-3">🚧 Under Development</h3>
                  <p className="text-white/90 mb-4">
                    We're working hard to bring you the best pet care experience. Our full dashboard and features are coming soon!
                  </p>
                  <div className="bg-white/20 rounded-lg p-3">
                    <p className="text-sm font-semibold">Current Status: Pre-Launch Phase</p>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Stay Tuned Card */}
            <motion.div
              variants={itemVariants}
              className="bg-gradient-to-r from-green-400 to-blue-500 rounded-2xl p-6 text-white shadow-xl"
            >
              <div className="flex items-start space-x-3">
                <div className="flex-shrink-0">
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                  >
                    <svg className="w-7 h-7 text-white/90" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"></path>
                    </svg>
                  </motion.div>
                </div>
                <div>
                  <h3 className="text-xl font-bold mb-3">🔔 Stay Tuned!</h3>
                  <p className="text-white/90 mb-4">
                    We'll notify you as soon as new features become available. Follow our progress and be the first to know!
                  </p>
                  <div className="bg-white/20 rounded-lg p-3">
                    <p className="text-sm font-semibold">Expected Launch: Coming Soon</p>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* What's Coming */}
            <motion.div
              variants={itemVariants}
              className="lg:col-span-2 bg-white/90 backdrop-blur-sm rounded-2xl p-8 shadow-xl"
            >
              <h3 className="text-2xl font-bold text-gray-800 mb-6 text-center">
                🚀 What's Coming Next
              </h3>
              
              <div className="grid md:grid-cols-3 gap-6">
                <div className="text-center">
                  <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <svg className="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"></path>
                    </svg>
                  </div>
                  <h4 className="font-semibold text-gray-800 mb-2">Appointment Booking</h4>
                  <p className="text-gray-600 text-sm">Schedule vet visits with ease</p>
                </div>
                
                <div className="text-center">
                  <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path>
                    </svg>
                  </div>
                  <h4 className="font-semibold text-gray-800 mb-2">Health Records</h4>
                  <p className="text-gray-600 text-sm">Track your pet's medical history</p>
                </div>
                
                <div className="text-center">
                  <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <svg className="w-8 h-8 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z"></path>
                    </svg>
                  </div>
                  <h4 className="font-semibold text-gray-800 mb-2">Mobile App</h4>
                  <p className="text-gray-600 text-sm">Access everything on the go</p>
                </div>
              </div>
            </motion.div>

            {/* Contact Support */}
            <motion.div
              variants={itemVariants}
              className="lg:col-span-2 bg-white/90 backdrop-blur-sm rounded-2xl p-6 shadow-xl"
            >
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-lg font-bold text-gray-800 mb-2">Need Help?</h3>
                  <p className="text-gray-600">
                    Have questions or feedback? We'd love to hear from you!
                  </p>
                </div>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="bg-blue-500 hover:bg-blue-600 text-white px-6 py-3 rounded-xl font-semibold transition-colors duration-200"
                >
                  Contact Support
                </motion.button>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </main>
    </div>
  );
}

export default DevelopmentDashboard;