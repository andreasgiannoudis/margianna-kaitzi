'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  LayoutDashboard,
  FileText,
  User,
  ExternalLink,
  LogOut,
} from 'lucide-react';
import { logoutAction } from '@/app/dashboard/actions';

const navItems = [
  { href: '/dashboard', label: 'Αρχική', icon: LayoutDashboard, exact: true },
  { href: '/dashboard/account', label: 'Λογαριασμός', icon: User },
  { href: '/dashboard/blog', label: 'Άρθρα (Blog)', icon: FileText },
];

export function DashboardSidebar({ email }: { email: string }) {
  const pathname = usePathname();

  return (
    <aside className="dash-sidebar" aria-label="Μενού διαχείρισης">
      <div className="dash-sidebar__brand">
        <span className="dash-sidebar__eyebrow">Ιατρείο</span>
        <strong className="dash-sidebar__name">Δρ. Μ.-Ι. Καϊτζή</strong>
        <span className="dash-sidebar__email">{email}</span>
      </div>

      <nav className="dash-sidebar__nav">
        {navItems.map(({ href, label, icon: Icon, exact }) => {
          const active = exact
            ? pathname === href
            : pathname === href || pathname.startsWith(`${href}/`);
          return (
            <Link
              key={href}
              href={href}
              className={`dash-nav-link ${active ? 'is-active' : ''}`}
            >
              <Icon size={17} strokeWidth={1.75} />
              <span>{label}</span>
            </Link>
          );
        })}
      </nav>

      <form action={logoutAction} className="dash-sidebar__footer">
        <button type="submit" className="dash-btn dash-btn--ghost">
          <LogOut size={16} strokeWidth={1.75} />
          <span>Αποσύνδεση</span>
        </button>
      </form>
    </aside>
  );
}