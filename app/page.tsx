'use client';
import Link from 'next/link';

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Header */}
      <header className="flex justify-between items-center p-6 bg-white shadow-md sticky top-0 z-50">
        <h1 className="text-3xl font-bold text-primary">Umar Ramadhan Web Studio</h1>
        <nav className="flex gap-4">
          <Link href="/login" className="px-4 py-2 bg-primary text-white rounded hover:bg-secondary transition">Login</Link>
          <Link href="/signup" className="px-4 py-2 border border-primary text-primary rounded hover:bg-primary/10 transition">Sign Up</Link>
        </nav>
      </header>

      {/* Hero Section */}
      <section className="flex-1 flex flex-col justify-center items-center text-center p-8 gap-6">
        <h2 className="text-4xl md:text-5xl font-bold text-gray-800">Build, Design, Inspire</h2>
        <p className="text-gray-600 max-w-2xl">
          I create modern web solutions with clean design, responsive layouts, and interactive elements.
        </p>
        <Link href="/signup" className="px-6 py-3 bg-primary text-white rounded-lg hover:bg-secondary transition">
          Get Started
        </Link>
      </section>

      {/* Value / Portfolio */}
      <section className="p-8 bg-white">
        <h3 className="text-2xl font-bold mb-4">Portfolio</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-card p-4 rounded-xl shadow-card hover:shadow-card-hover transition">
            <img src="/img/project1.jpg" alt="Project 1" className="rounded mb-2"/>
            <h4 className="font-bold text-lg">Project One</h4>
            <p className="text-gray-600">Web app design & development</p>
          </div>
          <div className="bg-card p-4 rounded-xl shadow-card hover:shadow-card-hover transition">
            <img src="/img/project2.jpg" alt="Project 2" className="rounded mb-2"/>
            <h4 className="font-bold text-lg">Project Two</h4>
            <p className="text-gray-600">Responsive landing page</p>
          </div>
          <div className="bg-card p-4 rounded-xl shadow-card hover:shadow-card-hover transition">
            <img src="/img/project3.jpg" alt="Project 3" className="rounded mb-2"/>
            <h4 className="font-bold text-lg">Project Three</h4>
            <p className="text-gray-600">Interactive dashboard</p>
          </div>
        </div>
      </section>

      {/* Testimonial */}
      <section className="p-8 bg-gray-50">
        <h3 className="text-2xl font-bold mb-4">Testimonials</h3>
        <div className="flex flex-col md:flex-row gap-6">
          <div className="bg-white p-4 rounded-xl shadow-card hover:shadow-card-hover transition flex-1">
            <p>"Amazing work, responsive and clean design."</p>
            <p className="mt-2 font-bold">— Client A</p>
          </div>
          <div className="bg-white p-4 rounded-xl shadow-card hover:shadow-card-hover transition flex-1">
            <p>"Delivered on time with modern web standards."</p>
            <p className="mt-2 font-bold">— Client B</p>
          </div>
        </div>
      </section>
      
      <div className="bg-blue-500 text-white p-4">Test Tailwind</div>


      {/* Footer */}
      <footer className="p-6 bg-white text-center text-gray-500">
        © 2026 Umar Ramadhan. All rights reserved.
      </footer>
    </div>
  )
}
