import Link from "next/link";
import React from "react";

export default function Header() {
  return (
    <header className="sticky top-0 z-50 w-full bg-medical-white/80 backdrop-blur-md border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <div className="flex items-center">
            <Link href="/" className="text-2xl font-bold tracking-widest uppercase text-deep-slate">
              Barekyne
            </Link>
          </div>
          <nav className="hidden md:flex space-x-8">
            <Link href="/" className="text-sm font-medium text-deep-slate/80 hover:text-deep-slate transition-colors">Home</Link>
            <Link href="/products" className="text-sm font-medium text-deep-slate/80 hover:text-deep-slate transition-colors">Products</Link>
            <Link href="/franchise" className="text-sm font-medium text-deep-slate/80 hover:text-deep-slate transition-colors">PCD Franchise</Link>
            <Link href="/about" className="text-sm font-medium text-deep-slate/80 hover:text-deep-slate transition-colors">About Us</Link>
          </nav>
          <div className="flex items-center">
            <Link 
              href="/contact" 
              className="inline-flex items-center justify-center px-6 py-2.5 border border-transparent text-sm font-medium rounded-sm text-medical-white bg-deep-slate hover:bg-deep-slate/90 transition-all shadow-sm"
            >
              Partner With Us
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}
