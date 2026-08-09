'use client';

import { Bell, Search, User } from 'lucide-react';

const AdminHeader = () => {
  return (
    <header className="h-16 bg-slate-900 border-b border-slate-800 px-6 flex items-center justify-between">
      {/* Search Bar */}
      <div className="relative w-64 md:w-80">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
        <input
          type="text"
          placeholder="Search..."
          className="w-full bg-slate-800 text-slate-200 text-sm rounded-lg pl-10 pr-4 py-2 border border-slate-700 focus:outline-none focus:border-indigo-500 transition"
        />
      </div>

      {/* Right Actions (Notification & User Profile) */}
      <div className="flex items-center gap-4">
        {/* Notification Button */}
        <button className="relative p-2 text-slate-400 hover:text-slate-200 hover:bg-slate-800 rounded-lg transition">
          <Bell size={20} />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-indigo-500 rounded-full"></span>
        </button>

        {/* User Profile */}
        <div className="flex items-center gap-3 pl-4 border-l border-slate-800">
          <div className="w-9 h-9 rounded-full bg-indigo-600 flex items-center justify-center text-white font-semibold">
            <User size={18} />
          </div>
          <div className="hidden sm:block">
            <h4 className="text-sm font-medium text-slate-200 leading-tight">Admin</h4>
            <p className="text-xs text-slate-400">admin@portfolio.com</p>
          </div>
        </div>
      </div>
    </header>
  );
};

export default AdminHeader;