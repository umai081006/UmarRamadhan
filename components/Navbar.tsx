'use client';
import { useState } from 'react';
import Link from 'next/link';

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="bg-white shadow-md px-6 py-4 flex justify-between items-center sticky top-0 z-50">
      <h1 className="text-xl font-bold text-blue-600">Umar Ramadhan</h1>
      <div className="md:hidden">
        <button onClick={() => setOpen(!open)} className="text-gray-800 focus:outline-none">
          ☰
        </button>
      </div>
      <ul className={`md:flex md:items-center md:gap-6 absolute md:static top-full left-0 w-full md:w-auto bg-white md:bg-transparent transition-all ${open ? 'block' : 'hidden'}`}>
        <li className="p-4 md:p-0"><Link href="/">Home</Link></li>
        <li className="p-4 md:p-0"><Link href="/login" className="bg-primary text-white px-4 py-2 rounded hover:bg-secondary transition">Login</Link></li>
        <li className="p-4 md:p-0"><Link href="/signup" className="border border-primary px-4 py-2 rounded hover:bg-primary/10 transition">Sign Up</Link></li>
      </ul>
    </nav>
  )
}
