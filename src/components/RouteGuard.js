// components/RouteGuard.js - Simplified for your FastAPI setup
"use client";

import { useEffect, useState } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import { useAuthContext } from './AuthProvider';
import { verifyToken } from '../services/authServices';

const RouteGuard = ({ children }) => {
  const router = useRouter();
  const pathname = usePathname();
  const { authState, refreshToken, logout } = useAuthContext();
  const [authorized, setAuthorized] = useState(false);
  const [loading, setLoading] = useState(true);

  // Define your protected routes
  const protectedRoutes = [
    '/dashboard',
    '/profile',
    '/settings',
    '/appointments',
    '/change-password',
  ];

  // Define public routes that authenticated users shouldn't access
  const authRoutes = ['/login', '/register', '/forgot-password', '/reset-password'];
  
  // Define routes that don't need any checking (completely public)
  const publicRoutes = ['/', '/about', '/contact', '/services'];

  useEffect(() => {
    const checkAuth = async () => {
      const isProtectedRoute = protectedRoutes.some(route => 
        pathname.startsWith(route)
      );
      const isAuthRoute = authRoutes.some(route => 
        pathname.startsWith(route)
      );
      const isPublicRoute = publicRoutes.includes(pathname);

      console.log('Route Guard Check:', {
        pathname,
        isAuthenticated: authState.isAuthenticated,
        isProtectedRoute,
        isAuthRoute,
        isPublicRoute,
        hasAccessToken: !!authState.accessToken,
        authLoading: authState.loading
      });

      // If it's a completely public route, allow access immediately
      if (isPublicRoute) {
        setAuthorized(true);
        setLoading(false);
        return;
      }

      // Wait for auth state to be initialized (but only for protected routes)
      if (authState.loading && isProtectedRoute) {
        return; // Keep loading until auth state is ready
      }

       // For auth routes, don't wait for auth loading if we're already on an auth page
       if (isAuthRoute && authState.loading) {
         setAuthorized(true);
         setLoading(false);
         return;
       }

      // Handle protected routes
      if (isProtectedRoute) {
        if (!authState.isAuthenticated || !authState.accessToken) {
          console.log('Redirecting to login - no authentication');
          setAuthorized(false);
          setLoading(false);
          router.push(`/login?redirect=${encodeURIComponent(pathname)}`);
          return;
        }

        // Verify token with backend
        try {
          const tokenResponse = await verifyToken(authState.accessToken);
          
          if (tokenResponse.valid) {
            console.log('Token is valid, allowing access');
            setAuthorized(true);
            setLoading(false);
            return;
          } else {
            console.log('Token invalid, attempting refresh...');
            
            try {
              // Try to refresh the token
              await refreshToken();
              console.log('Token refreshed successfully');
              
              // After refresh, the useAuth hook will update authState
              // The effect will run again with the new token
              return;
              
            } catch (error) {
              console.error('Token refresh failed:', error);
              console.log('Logging out due to refresh failure');
              await logout();
              return;
            }
          }
        } catch (error) {
          console.error('Token verification failed:', error);
          console.log('Attempting token refresh due to verification error...');
          
          try {
            await refreshToken();
            console.log('Token refreshed after verification error');
            return;
          } catch (refreshError) {
            console.error('Token refresh failed after verification error:', refreshError);
            await logout();
            return;
          }
        }
      }

      // Handle auth routes (login, register, etc.)
      if (isAuthRoute) {
        if (authState.isAuthenticated && authState.accessToken) {
          // Quick check - if we have token, verify it's still valid
          try {
            const tokenResponse = await verifyToken(authState.accessToken);
            
            if (tokenResponse.valid) {
              console.log('Redirecting to dashboard - authenticated user accessing auth route');
              setAuthorized(false);
              setLoading(false);
              router.push('/dashboard');
              return;
            } else {
              // Token is invalid, allow access to auth routes
              console.log('Token invalid, allowing access to auth route');
              setAuthorized(true);
              setLoading(false);
              return;
            }
          } catch (error) {
            // If verification fails, assume token is invalid and allow auth route access
            console.log('Token verification failed, allowing access to auth route');
            setAuthorized(true);
            setLoading(false);
            return;
          }
        }

        // Not authenticated, allow access to auth routes
        setAuthorized(true);
        setLoading(false);
        return;
      }

      // For any other routes, allow access
      setAuthorized(true);
      setLoading(false);
    };

    checkAuth();
  }, [pathname, router, authState.isAuthenticated, authState.loading, authState.accessToken, refreshToken, logout]);

  // Show loading spinner while checking
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="flex flex-col items-center space-y-4">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500"></div>
          <p className="text-gray-600">Loading...</p>
        </div>
      </div>
    );
  }

  // Don't render children if not authorized (redirect is in progress)
  if (!authorized) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="flex flex-col items-center space-y-4">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500"></div>
          <p className="text-gray-600">Redirecting...</p>
        </div>
      </div>
    );
  }

  return children;
};

export default RouteGuard;