'use client';
import { useState } from 'react';
import { Menu, X, Package, Users, FileText, Settings, LogOut, LayoutDashboard, ChevronLeft, ChevronRight, Download } from "lucide-react";

export default function Sidebar({ user, onLogout, onNavigate, currentPage, mobileOpen, setMobileOpen }) {
  const [collapsed, setCollapsed] = useState(false);

  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'products', label: 'Products', icon: Package },
    { id: 'downloads', label: 'Downloads', icon: Download },
    { id: 'team', label: 'Team', icon: Users },
    { id: 'reports', label: 'Reports', icon: FileText },
    { id: 'settings', label: 'Settings', icon: Settings },
  ];

  // Handle navigation click (close mobile menu if open)
  const handleNavClick = (id) => {
    onNavigate(id);
    if (mobileOpen) setMobileOpen(false);
  };

  const sidebarContent = (
    <div className="flex flex-col h-full">
      {/* Logo Area */}
      <div className={`p-6 flex items-center ${collapsed ? 'justify-center' : 'justify-between'}`}>
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center shadow-lg shadow-blue-200">
            <span className="text-white font-bold text-xl">A</span>
          </div>
          <h1 className={`font-bold text-xl text-gray-800 tracking-wide ${collapsed ? 'hidden' : 'block'}`}>
            AQUA<span className="text-blue-600">ADMIN</span>
          </h1>
        </div>

        {/* Desktop Collapse Toggle */}
        <button
          onClick={() => setCollapsed(!collapsed)}
          className={`hidden md:flex items-center justify-center w-8 h-8 rounded-full bg-gray-100 text-gray-500 hover:bg-blue-50 hover:text-blue-600 transition-colors ${collapsed ? 'absolute -right-4 top-8 shadow-md border border-gray-200 bg-white' : ''}`}
        >
          {collapsed ? <ChevronRight size={16} /> : <ChevronLeft size={16} />}
        </button>

        {/* Mobile Close Button */}
        <button
          onClick={() => setMobileOpen(false)}
          className="md:hidden p-2 text-gray-500 hover:bg-gray-100 rounded-lg"
        >
          <X size={24} />
        </button>
      </div>

      {/* Navigation */}
      <nav className="flex-1 mt-6 px-3 space-y-1">
        {navItems.map((item) => {
          const isActive = currentPage === item.id;
          return (
            <button
              key={item.id}
              onClick={() => handleNavClick(item.id)}
              className={`w-full flex items-center px-3 py-3 rounded-lg transition-all duration-200 group relative ${isActive
                  ? 'bg-blue-50 text-blue-700'
                  : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                }`}
              title={collapsed ? item.label : ''}
            >
              <div className={`flex items-center ${collapsed ? 'justify-center w-full' : ''}`}>
                <item.icon
                  size={22}
                  className={`${isActive ? 'text-blue-600' : 'text-gray-400 group-hover:text-gray-600'} transition-colors`}
                />
                <span className={`ml-3 font-medium whitespace-nowrap ${collapsed ? 'hidden' : 'block'}`}>
                  {item.label}
                </span>
              </div>

              {/* Active Indicator Bar */}
              {isActive && (
                <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-8 bg-blue-600 rounded-r-full"></div>
              )}
            </button>
          );
        })}
      </nav>

      {/* Profile Section */}
      <div className="p-4 mt-auto border-t border-gray-100">
        <div className={`flex items-center gap-3 ${collapsed ? 'justify-center' : ''}`}>
          <div className="w-10 h-10 bg-gradient-to-br from-gray-700 to-gray-900 rounded-full flex items-center justify-center text-white font-bold shadow-md flex-shrink-0">
            {user?.name.charAt(0) || "E"}
          </div>
          <div className={`overflow-hidden ${collapsed ? 'hidden' : 'block'}`}>
            <p className="text-sm font-semibold text-gray-800 truncate">{user?.name || "Employee"}</p>
            <p className="text-xs text-gray-500 truncate">ID: {user?.id}</p>
          </div>

          <button
            onClick={onLogout}
            className={`ml-auto p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors ${collapsed ? 'hidden' : 'block'}`}
            title="Logout"
          >
            <LogOut size={20} />
          </button>
        </div>
      </div>
    </div>
  );

  return (
    <>
      {/* Mobile Backdrop */}
      {mobileOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 md:hidden backdrop-blur-sm transition-opacity"
          onClick={() => setMobileOpen(false)}
        />
      )}

      {/* Sidebar Container */}
      <aside
        className={`
          fixed md:sticky top-0 left-0 z-50 h-screen bg-white border-r border-gray-200 shadow-sm transition-all duration-300 ease-in-out
          ${mobileOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}
          ${collapsed ? 'md:w-20' : 'md:w-72'}
          w-72
        `}
      >
        {sidebarContent}
      </aside>
    </>
  );
}