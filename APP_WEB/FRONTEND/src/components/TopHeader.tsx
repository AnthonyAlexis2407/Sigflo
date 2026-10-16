import React from 'react';
import { Bell, Menu } from 'lucide-react';
import { useSidebar } from '../context/SidebarContext';

interface TopHeaderProps {
  breadcrumb: string;
  title: string;
  action?: React.ReactNode;
}

export default function TopHeader({ breadcrumb, title, action }: TopHeaderProps) {
  const { toggleSidebar } = useSidebar();

  return (
    <header className="min-h-[58px] sm:min-h-[64px] lg:min-h-[72px] bg-white border-b border-gray-200 flex items-center justify-between px-3 sm:px-6 lg:px-8 shrink-0 gap-2 sm:gap-4 sticky top-0 z-30">
      <div className="flex items-center gap-2 sm:gap-3 min-w-0">
        <button
          type="button"
          onClick={toggleSidebar}
          className="lg:hidden p-1.5 -ml-1 text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded-lg transition-colors shrink-0"
          aria-label="Abrir menú de navegación"
        >
          <Menu className="w-5 h-5 sm:w-6 sm:h-6" />
        </button>

        <div className="min-w-0">
          <p className="text-[11px] lg:text-[12px] text-gray-500 mb-0.5 truncate">{breadcrumb}</p>
          <h2 className="text-[16px] sm:text-[18px] lg:text-[22px] font-bold text-gray-900 leading-tight truncate">{title}</h2>
        </div>
      </div>

      <div className="flex items-center space-x-2 sm:space-x-3 lg:space-x-4 shrink-0">
        {action}
        <span className="hidden md:flex px-3 lg:px-4 py-1.5 lg:py-2 bg-[#ecfdf5] text-[#059669] text-xs lg:text-sm font-semibold rounded-full items-center border border-[#a7f3d0]">
          <span className="w-2 h-2 lg:w-2.5 lg:h-2.5 bg-[#10b981] rounded-full mr-2 animate-pulse"></span>
          <span>Tiempo real</span>
        </span>
        <button className="relative p-1.5 sm:p-2 lg:p-2.5 text-gray-600 hover:text-gray-900 focus:outline-none transition-colors border border-gray-200 rounded-xl hover:bg-gray-50">
          <Bell className="w-4 h-4 lg:w-5 lg:h-5" />
          <span className="absolute top-1 lg:top-2 right-1 lg:right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
        </button>
      </div>
    </header>
  );
}
