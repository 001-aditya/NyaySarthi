import { Outlet } from "react-router-dom";
import { useState, useCallback } from "react";
import Sidebar from "./Sidebar";
import Header from "./Header";
import MobileMenu from "./MobileMenu";

export default function AppLayout() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  const toggleMobile = useCallback(() => setMobileOpen(v => !v), []);
  const closeMobile = useCallback(() => setMobileOpen(false), []);
  const toggleSidebar = useCallback(() => setSidebarCollapsed(v => !v), []);

  return (
    <div className="min-h-screen overflow-x-hidden bg-[#F8FAFC]">
      <Sidebar collapsed={sidebarCollapsed} onToggle={toggleSidebar} />
      <div
        className={`min-h-screen transition-[margin] duration-300 ${
          sidebarCollapsed ? "lg:ml-[78px]" : "lg:ml-[248px]"
        }`}
      >
        <Header onMenu={toggleMobile} />
        <main className="mx-auto max-w-[1400px] p-4 md:p-6 lg:p-8">
          <Outlet />
        </main>
      </div>
      <MobileMenu open={mobileOpen} onClose={closeMobile} />
    </div>
  );
}