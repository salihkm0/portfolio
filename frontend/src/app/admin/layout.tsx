"use client";

import React, { useEffect } from 'react';
import Link from 'next/link';
import { useRouter, usePathname } from 'next/navigation';
import { LayoutDashboard, LogOut } from 'lucide-react';

const AdminLayout = ({ children }: { children: React.ReactNode }) => {
  const router = useRouter();
  // Basic auth check (will be enhanced with proper state management later)
  const token = typeof window !== 'undefined' ? localStorage.getItem('adminToken') : null;

  useEffect(() => {
    if (!token) {
      router.replace("/admin/login");
    }
  }, [token, router]);

  if (!token) {
    return null; // Prevents flash of protected content
  }

  const handleLogout = () => {
    localStorage.removeItem('adminToken');
    router.push('/admin/login');
  };

  return (
    <div className="min-h-screen bg-gray-100 flex">
      {/* Sidebar */}
      <div className="w-64 bg-white shadow-md">
        <div className="p-6">
          <h2 className="text-2xl font-bold text-gray-800">Admin Panel</h2>
        </div>
        <nav className="mt-6">
          <Link href="/admin" className="flex items-center px-6 py-3 text-gray-700 hover:bg-gray-100">
            <LayoutDashboard size={20} className="mr-3" />
            Dashboard
          </Link>
          <Link href="/admin/projects" className="flex items-center px-6 py-3 text-gray-700 hover:bg-gray-100">
            <LayoutDashboard size={20} className="mr-3" />
            Manage Projects
          </Link>
          <Link href="/admin/services" className="flex items-center px-6 py-3 text-gray-700 hover:bg-gray-100">
            <LayoutDashboard size={20} className="mr-3" />
            Manage Services
          </Link>
          <Link href="/admin/experience" className="flex items-center px-6 py-3 text-gray-700 hover:bg-gray-100">
            <LayoutDashboard size={20} className="mr-3" />
            Manage Experience
          </Link>
          <Link href="/admin/skills" className="flex items-center px-6 py-3 text-gray-700 hover:bg-gray-100">
            <LayoutDashboard size={20} className="mr-3" />
            Manage Skills
          </Link>
          <Link href="/admin/clients" className="flex items-center px-6 py-3 text-gray-700 hover:bg-gray-100">
            <LayoutDashboard size={20} className="mr-3" />
            Manage Clients
          </Link>
          {/* Add more nav links for Managing components */}
        </nav>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col">
        <header className="bg-white shadow-sm py-4 px-6 flex justify-between items-center">
          <h1 className="text-xl font-semibold text-gray-800">Portfolio Management</h1>
          <button 
            onClick={handleLogout}
            className="flex items-center text-red-600 hover:text-red-800"
          >
            <LogOut size={20} className="mr-2" />
            Logout
          </button>
        </header>
        <main className="flex-1 p-6 overflow-y-auto">
          {children}
        </main>
      </div>
    </div>
  );
};

export default AdminLayout;
