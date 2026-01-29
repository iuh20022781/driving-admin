"use client";

import Sidebar from "./Sidebar";
import Topbar from "./Topbar";
import { SidebarProvider } from "./SidebarContext";

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <SidebarProvider>
      <div className="min-h-screen app-bg">
        <div className="flex">
          <Sidebar />
          <div className="flex-1">
            <Topbar />
            <main className="px-5 py-5">{children}</main>
          </div>
        </div>
      </div>
    </SidebarProvider>
  );
}
