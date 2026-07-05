'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useSession, signOut } from 'next-auth/react';
import {
  LayoutDashboard,
  BookOpen,
  FileText,
  MessageCircle,
  BarChart3,
  Settings,
  LogOut,
  User,
  X,
} from 'lucide-react';
import { useSidebar } from '@/components/shared/sidebar-context';

const navLinks = [
  {
    label: 'Dashboard',
    href: '/portal',
    icon: LayoutDashboard,
    color: 'border-slate-400',
  },
  {
    label: 'E.L.L.A.',
    href: '/portal/ella',
    icon: BookOpen,
    color: 'border-indigo-500',
  },
  {
    label: 'O.B.R.A.',
    href: '/portal/obra',
    icon: FileText,
    color: 'border-emerald-500',
  },
  {
    label: 'Y.A.L.A.',
    href: '/portal/yala',
    icon: MessageCircle,
    color: 'border-amber-500',
  },
];

const bottomLinks = [
  {
    label: 'Settings',
    href: '/portal/settings',
    icon: Settings,
    color: 'border-slate-400',
  },
];

function isActive(pathname: string, href: string): boolean {
  if (href === '/portal') {
    return pathname === '/portal';
  }
  return pathname.startsWith(href);
}

export default function Sidebar() {
  const pathname = usePathname();
  const { data: session } = useSession();
  const { isOpen, close } = useSidebar();
  const userName = session?.user?.name || 'User';
  const userEmail = session?.user?.email || '';
  const userRole = (session?.user as { role?: string } | undefined)?.role;
  const showInsights = userRole === 'admin' || userRole === 'member';

  const handleNavClick = () => {
    close();
  };

  const sidebarContent = (
    <>
      {/* Logo */}
      <div className="flex items-center justify-between px-6 py-6">
        <div className="flex items-center gap-2">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-indigo-600 text-sm font-bold">
            eS
          </div>
          <div>
            <div className="text-lg font-bold leading-tight text-white">
              eSANGGUNI
            </div>
            <div className="text-sm leading-tight text-slate-400">Portal</div>
          </div>
        </div>
        {/* Close button - mobile only */}
        <button
          onClick={close}
          className="rounded-lg p-1.5 text-slate-400 hover:bg-white/10 hover:text-white md:hidden"
          aria-label="Close navigation menu"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      {/* Main Navigation */}
      <nav className="flex-1 space-y-1 px-3 py-2">
        {navLinks.map((link) => {
          const Icon = link.icon;
          const active = isActive(pathname, link.href);

          return (
            <Link
              key={link.href}
              href={link.href}
              onClick={handleNavClick}
              className={`flex items-center gap-3 rounded-lg px-4 py-2.5 text-sm font-medium transition-colors ${
                active
                  ? `border-l-2 ${link.color} bg-white/10 pl-3.5 text-white`
                  : 'border-l-2 border-transparent text-slate-300 hover:bg-white/5 hover:text-white'
              }`}
            >
              <Icon className="h-5 w-5 shrink-0" />
              {link.label}
            </Link>
          );
        })}

        {/* Insights - admin/member only */}
        {showInsights && (
          <Link
            href="/portal/insights"
            onClick={handleNavClick}
            className={`flex items-center gap-3 rounded-lg px-4 py-2.5 text-sm font-medium transition-colors ${
              isActive(pathname, '/portal/insights')
                ? 'border-l-2 border-purple-500 bg-white/10 pl-3.5 text-white'
                : 'border-l-2 border-transparent text-slate-300 hover:bg-white/5 hover:text-white'
            }`}
          >
            <BarChart3 className="h-5 w-5 shrink-0" />
            Insights
          </Link>
        )}

        {/* Separator */}
        <div className="my-3 border-t border-slate-700" />

        {bottomLinks.map((link) => {
          const Icon = link.icon;
          const active = isActive(pathname, link.href);

          return (
            <Link
              key={link.href}
              href={link.href}
              onClick={handleNavClick}
              className={`flex items-center gap-3 rounded-lg px-4 py-2.5 text-sm font-medium transition-colors ${
                active
                  ? `border-l-2 ${link.color} bg-white/10 pl-3.5 text-white`
                  : 'border-l-2 border-transparent text-slate-300 hover:bg-white/5 hover:text-white'
              }`}
            >
              <Icon className="h-5 w-5 shrink-0" />
              {link.label}
            </Link>
          );
        })}
      </nav>

      {/* User Info & Sign Out */}
      <div className="border-t border-slate-700 px-4 py-4">
        <div className="flex items-center gap-3">
          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-slate-600">
            <User className="h-4 w-4 text-slate-300" />
          </div>
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-medium text-white">{userName}</p>
            <p className="truncate text-xs text-slate-400">{userEmail}</p>
          </div>
          <button
            onClick={() => signOut({ callbackUrl: '/sign-in' })}
            className="shrink-0 rounded-lg p-1.5 text-slate-400 transition-colors hover:bg-white/10 hover:text-white"
            title="Sign out"
          >
            <LogOut className="h-4 w-4" />
          </button>
        </div>
      </div>
    </>
  );

  return (
    <>
      {/* Desktop sidebar - always visible */}
      <aside className="fixed left-0 top-0 z-40 hidden h-screen w-64 flex-col bg-slate-800 text-white md:flex">
        {sidebarContent}
      </aside>

      {/* Mobile overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/50 md:hidden"
          onClick={close}
          aria-hidden="true"
        />
      )}

      {/* Mobile sidebar drawer */}
      <aside
        className={`fixed left-0 top-0 z-50 flex h-screen w-64 flex-col bg-slate-800 text-white transition-transform duration-300 ease-in-out md:hidden ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        {sidebarContent}
      </aside>
    </>
  );
}
