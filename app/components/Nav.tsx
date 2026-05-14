"use client"
import Link from "next/link";
import { useState } from "react";

export default function NavigationBar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="bg-slate-950 text-white h-20 flex items-center justify-between px-4 relative">
      <div className="flex items-center">
        <Link href="/" className="mr-4">Home</Link>
      </div>
      <div className="hidden md:flex space-x-4">
        <Link href="/about">About</Link>
        <Link href="/contact">Contact</Link>
        <Link href="/pricing">Pricing</Link>
      </div>
      <div className="flex items-center">
        <Link href="/login" className="mr-4 md:mr-0">Login</Link>
        <button onClick={() => setIsOpen(!isOpen)} className="md:hidden focus:outline-none">
          <span className="block w-6 h-1 bg-white mb-1"></span>
          <span className="block w-6 h-1 bg-white mb-1"></span>
          <span className="block w-6 h-1 bg-white"></span>
        </button>
      </div>
      {isOpen && (
        <div className="absolute top-20 left-0 w-full bg-slate-950 md:hidden z-10">
          <ul className="flex flex-col items-center py-4 space-y-2">
            <li><Link href="/about" onClick={() => setIsOpen(false)}>About</Link></li>
            <li><Link href="/contact" onClick={() => setIsOpen(false)}>Contact</Link></li>
            <li><Link href="/pricing" onClick={() => setIsOpen(false)}>Pricing</Link></li>
            <li><Link href="/login" onClick={() => setIsOpen(false)}>Login</Link></li>
          </ul>
        </div>
      )}
    </nav>
  )
}
