'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { 
  LayoutDashboard, 
  FolderKanban, 
  PlusCircle, 
  User, 
  LogOut, 
  ChevronLeft, 
  ChevronRight 
} from 'lucide-react';

export default function Sidebar() {
  const pathname = usePathname();
  const [isCollapsed, setIsCollapsed] = useState(false);

  // Sidebar Menu Items
  const navItems = [
    {
      name: 'Dashboard',
      href: '/mypanel/dashboard',
      icon: LayoutDashboard,
    },
    {
      name: 'Manage Projects',
      href: '/mypanel/projects',
      icon: FolderKanban,
    },
    {
      name: 'Add Project',
      href: '/mypanel/projects/add',
      icon: PlusCircle,
    },
    {
      name: 'Profile Settings',
      href: '/mypanel/profile',
      icon: User,
    },
  ];

  return (
    <aside
      className={`relative h-screen bg-slate-900 text-slate-100 transition-all duration-300 flex flex-col justify-between border-r border-slate-800 ${
        isCollapsed ? 'w-20' : 'w-64'
      }`}
    >
      {/* Collapse Toggle Button */}
      <button
        onClick={() => setIsCollapsed(!isCollapsed)}
        className="absolute -right-3 top-8 bg-indigo-600 text-white p-1 rounded-full hover:bg-indigo-700 transition"
      >
        {isCollapsed ? <ChevronRight size={16} /> : <ChevronLeft size={16} />}
      </button>

      <div>
        {/* Logo / Header Section */}
        <div className="h-16 flex items-center justify-center border-b border-slate-800 px-4">
          {isCollapsed ? (
            <span className="font-bold text-xl text-indigo-400">A</span>
          ) : (
            <h2 className="font-bold text-xl text-indigo-400 tracking-wider">
              ADMIN PANEL
            </h2>
          )}
        </div>

        {/* Navigation Links */}
        <nav className="mt-6 px-3 space-y-2">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = pathname === item.href;

            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center gap-4 px-3 py-3 rounded-lg text-sm font-medium transition-all ${
                  isActive
                    ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/30'
                    : 'text-slate-400 hover:bg-slate-800 hover:text-slate-200'
                }`}
              >
                <Icon size={20} className="shrink-0" />
                {!isCollapsed && <span>{item.name}</span>}
              </Link>
            );
          })}
        </nav>
      </div>

      {/* Footer / Logout Section */}
      <div className="p-3 border-t border-slate-800">
        <button
          onClick={() => alert('Logging out...')}
          className="w-full flex items-center gap-4 px-3 py-3 rounded-lg text-sm font-medium text-rose-400 hover:bg-rose-500/10 transition"
        >
          <LogOut size={20} className="shrink-0" />
          {!isCollapsed && <span>Logout</span>}
        </button>
      </div>
    </aside>
  );
}