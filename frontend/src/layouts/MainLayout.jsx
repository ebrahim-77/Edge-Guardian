import { useState } from "react";
import { Outlet } from "react-router-dom";
import Sidebar from "@/components/sidebar/Sidebar";
import Navbar from "@/components/Navbar/Navbar";
import FooterStatus from "@/components/FooterStatus/FooterStatus";

export default function MainLayout({ children }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="dark min-h-svh bg-background text-foreground">
      {/* Fixed left sidebar (drawer on mobile) */}
      <Sidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      {/* Content column — offset by sidebar width on desktop */}
      <div className="flex min-h-svh flex-col lg:pl-64">
        <Navbar onMenuClick={() => setSidebarOpen(true)} />

        <main className="flex-1 p-4 sm:p-6">
          {/* Supports both nested routes (<Outlet/>) and direct children */}
          {children ?? <Outlet />}
        </main>

        <FooterStatus />
      </div>
    </div>
  );
}
