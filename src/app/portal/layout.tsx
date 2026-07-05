'use client';

import Sidebar from '@/components/shared/sidebar';
import { SidebarProvider, useSidebar } from '@/components/shared/sidebar-context';
import { Menu } from 'lucide-react';

function PortalContent({ children }: { children: React.ReactNode }) {
  const { open } = useSidebar();

  return (
    <div className="flex min-h-screen">
      <Sidebar />
      <main className="flex-1 bg-slate-50 md:ml-64">
        {/* Mobile header with hamburger */}
        <div className="sticky top-0 z-30 flex h-14 items-center gap-3 border-b bg-white px-4 md:hidden">
          <button
            onClick={open}
            className="rounded-lg p-2 text-slate-600 hover:bg-slate-100"
            aria-label="Open navigation menu"
          >
            <Menu className="h-5 w-5" />
          </button>
          <div className="flex items-center gap-2">
            <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-indigo-600 text-xs font-bold text-white">
              eS
            </div>
            <span className="text-sm font-semibold text-slate-900">eSANGGUNI</span>
          </div>
        </div>
        {children}
      </main>
    </div>
  );
}

export default function PortalLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <SidebarProvider>
      <PortalContent>{children}</PortalContent>
    </SidebarProvider>
  );
}
