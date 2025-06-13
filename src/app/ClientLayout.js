// app/ClientLayout.js
"use client";

import { usePathname } from "next/navigation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { AuthProvider } from "@/components/AuthProvider";
import RouteGuard from "@/components/RouteGuard";

export default function ClientLayout({ children }) {
  const pathname = usePathname();
  const isAuthPage = pathname === "/login" || pathname === "/register";

  return (
    <AuthProvider>
      <RouteGuard>
        {isAuthPage && <Navbar />}
        <main>{children}</main>
        {isAuthPage && <Footer />}
      </RouteGuard>
    </AuthProvider>
  );
}