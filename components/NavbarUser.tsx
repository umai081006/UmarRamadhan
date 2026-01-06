'use client';
import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function NavbarUser() {
  const [menuOpen, setMenuOpen] = useState(false);
  const path = usePathname();
  const links = [
    { href: '/dashboard', label: 'Dashboard' },
    { href: '/profile', label: 'Profile' },
    { href: '/logout', label: 'Logout' },
  ];

  return (
    <nav className="w-full bg-card shadow-card px-6 py-4 sticky top-0 z-50">
      <div className="flex justify-between items-center">
        <Link href="/dashboard" className="text-xl font-bold text-primary">User Dashboard</Link>

        <div className="hidden md:flex gap-4">
          {links.map(l => (
            <Link key={l.href} href={l.href} className={`px-4 py-2 rounded transition ${path === l.href ? 'bg-primary text-white' : 'text-primary border border-primary'}`}>
              {l.label}
            </Link>
          ))}
        </div>

        <button className="md:hidden flex flex-col justify-center items-center gap-1 w-8 h-8" onClick={() => setMenuOpen(!menuOpen)}>
          <span className={`block h-1 w-6 bg-primary transition-all ${menuOpen ? 'rotate-45 translate-y-2' : ''}`} />
          <span className={`block h-1 w-6 bg-primary transition-all ${menuOpen ? 'opacity-0' : ''}`} />
          <span className={`block h-1 w-6 bg-primary transition-all ${menuOpen ? '-rotate-45 -translate-y-2' : ''}`} />
        </button>
      </div>

      {menuOpen && (
        <div className="flex flex-col mt-4 gap-2 md:hidden">
          {links.map(l => (
            <Link key={l.href} href={l.href} onClick={() => setMenuOpen(false)} className={`px-4 py-2 rounded transition ${path === l.href ? 'bg-primary text-white' : 'text-primary border border-primary'}`}>
              {l.label}
            </Link>
          ))}
        </div>
      )}
    </nav>
  );
}
