'use client';

// REMOVE: import { useSession, signOut } from 'next-auth/react';
// Use Redux or RTK Query for session state and signOut logic
import { useSelector, useDispatch } from 'react-redux';
import { logout } from '@/redux/features/authSlice';
import { signOut } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import Link from 'next/link';
import {
  LogOut,
  Menu,
  X,
  Home,
  Search,
  FileText,
  User,
  Settings,
  BarChart3,
  Users,
} from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function DashboardLayout({ children }) {
  const { isAuthenticated, user } = useSelector(state => state.auth);
  const dispatch = useDispatch();
  const router = useRouter();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  if (!isAuthenticated) {
    router.push('/login');
    return null;
  }

  const isAdmin = user?.role === 'admin';

  const navigationItems = [
    {
      name: 'Dashboard',
      href: '/dashboard',
      icon: Home,
      public: true,
    },
    {
      name: 'Search Land',
      href: '/search',
      icon: Search,
      public: true,
    },
    {
      name: 'Reports',
      href: '/report',
      icon: FileText,
      public: true,
    },
    {
      name: 'Profile',
      href: '/profile',
      icon: User,
      public: true,
    },
    {
      name: 'Analytics',
      href: '/admin/analytics',
      icon: BarChart3,
      admin: true,
    },
    {
      name: 'Users',
      href: '/admin/users',
      icon: Users,
      admin: true,
    },
    {
      name: 'Settings',
      href: '/admin/settings',
      icon: Settings,
      admin: true,
    },
  ];

  const visibleItems = navigationItems.filter(item => {
    if (item.admin) return isAdmin;
    return item.public;
  });

  return (
    <div className="flex h-screen bg-gray-50">
      {/* Mobile Overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/50 lg:hidden z-40"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed lg:static inset-y-0 left-0 z-50 w-64 bg-white border-r border-gray-200 transform transition-transform duration-300 ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        }`}
      >
        {/* Logo/Brand */}
        <div className="p-6 border-b border-gray-200">
          <h2 className="text-2xl font-bold text-indigo-600">LandCheck</h2>
          <p className="text-xs text-gray-500 mt-1">Bangladesh Land Validator</p>
        </div>

        {/* Navigation */}
        <nav className="p-4 space-y-2">
          {visibleItems.map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setSidebarOpen(false)}
                className="flex items-center gap-3 px-4 py-2.5 rounded-lg text-gray-700 hover:bg-indigo-50 hover:text-indigo-600 transition-colors"
              >
                <Icon className="w-5 h-5" />
                <span className="text-sm font-medium">{item.name}</span>
              </Link>
            );
          })}
        </nav>

        {/* Admin Badge */}
        {isAdmin && (
          <div className="absolute bottom-4 left-4 right-4">
            <div className="bg-amber-50 border border-amber-200 rounded-lg p-3">
              <p className="text-xs font-semibold text-amber-900">Administrator</p>
              <p className="text-xs text-amber-700 mt-1">Full system access</p>
            </div>
          </div>
        )}
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Top Navigation Bar */}
        <header className="bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="lg:hidden p-2 hover:bg-gray-100 rounded-lg"
            >
              {sidebarOpen ? (
                <X className="w-6 h-6" />
              ) : (
                <Menu className="w-6 h-6" />
              )}
            </button>
            <h1 className="text-xl font-semibold text-gray-900">
              {user?.name || 'User'}
            </h1>
          </div>

          {/* User Menu */}
          <div className="flex items-center gap-4">
            <div className="text-right">
              <p className="text-sm font-medium text-gray-900">{user?.name}</p>
              <p className="text-xs text-gray-500">{user?.email}</p>
            </div>
            <Button
              onClick={async () => {
                dispatch(logout());
                await signOut({ callbackUrl: '/login' });
              }}
              variant="ghost"
              className="text-gray-600 hover:text-red-600"
            >
              <LogOut className="w-5 h-5" />
            </Button>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 overflow-auto">
          <div className="p-6">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}