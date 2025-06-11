"use client";

import { usePathname } from "next/navigation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function ClientLayout({ children }) {
  const pathname = usePathname();
  const isAuthPage = pathname === "/" || pathname === "/register";

  return (
    <>
      {isAuthPage && <Navbar />}
      <main>{children}</main>
      {isAuthPage && <Footer />}
    </>
  );
}