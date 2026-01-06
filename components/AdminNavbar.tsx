'use client';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import Link from 'next/link';

export default function AdminNavbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const tabs = ['previews','orders','chat'];

  return (
    <nav className="bg-white shadow-md mb-6">
      <div className="max-w-7xl mx-auto px-4 flex justify-between items-center h-16">
        <div className="font-bold text-xl">Admin Panel</div>
        <div className="hidden md:flex gap-4">
          {tabs.map(t => (
            <Link
              key={t}
              href={`/admin#${t}`}
              className={`px-3 py-2 rounded ${pathname.includes(t) ? 'bg-primary text-white' : 'text-gray-700 hover:bg-gray-100'}`}
            >
              {t.charAt(0).toUpperCase()+t.slice(1)}
            </Link>
          ))}
        </div>
        <div className="md:hidden">
          <button onClick={() => setOpen(!open)}>
            <span className="material-icons">menu</span>
          </button>
        </div>
      </div>

      {open && (
        <div className="md:hidden flex flex-col px-4 pb-4 gap-2 bg-white shadow">
          {tabs.map(t => (
            <Link
              key={t}
              href={`/admin#${t}`}
              className={`px-3 py-2 rounded ${pathname.includes(t) ? 'bg-primary text-white' : 'text-gray-700 hover:bg-gray-100'}`}
              onClick={() => setOpen(false)}
            >
              {t.charAt(0).toUpperCase()+t.slice(1)}
            </Link>
          ))}
        </div>
      )}
    </nav>
  );
}
