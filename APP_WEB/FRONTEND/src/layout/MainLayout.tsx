import React from 'react';
import Sidebar from '../components/Sidebar';
import { SidebarProvider, useSidebar } from '../context/SidebarContext';

function LayoutInner({ children }: { children: React.ReactNode }) {
  const { sidebarOpen, setSidebarOpen } = useSidebar();

  return (
    <div className="flex h-screen overflow-hidden bg-slate-50">
      <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />
      <div className="flex-1 flex flex-col h-screen overflow-hidden min-w-0 bg-[#F1F5F9]">
        <main className="flex-1 overflow-y-auto overflow-x-hidden page-enter flex flex-col min-w-0 relative">
          <div className="mx-auto w-full max-w-[1440px] h-full flex flex-col shadow-[0_0_60px_-15px_rgba(0,0,0,0.05)] bg-[#F8FAFC] border-x border-slate-200/50">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}

export default function MainLayout({ children }: { children: React.ReactNode }) {
  return (
    <SidebarProvider>
      <LayoutInner>{children}</LayoutInner>
    </SidebarProvider>
  );
}
