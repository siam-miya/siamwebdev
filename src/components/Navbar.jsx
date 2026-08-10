'use client';

import Link from 'next/link';
import { useState, useEffect } from 'react';
import { usePathname } from 'next/navigation';
import { FiArrowUpRight, FiMenu, FiX } from 'react-icons/fi';
import Image from 'next/image';
import main_logo from "../../public/my-logo.png";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  const isHomePage = pathname === '/';

  // Listen to scroll event
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Prevent background scrolling when mobile menu is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
  }, [isOpen]);

  return (
    <>
      <nav
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 border-b border-b-[rgba(0,0,0,0.24)] ${
          scrolled
            ? 'bg-[#FDF4EA]/90 backdrop-blur-md shadow-sm border-b border-zinc-200/80 py-3'
            : isHomePage
            ? 'bg-transparent py-4'
            : 'bg-[#FDF4EA] border-b border-zinc-200/80 py-4'
        }`}
      >
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between relative z-10">
          
          {/* Left: Logo Section */}
          <Link href="/" className="flex items-center gap-2 cursor-pointer group">
            <div className="relative w-36 sm:w-44 md:w-48 h-auto transition-transform duration-300 group-hover:scale-105">
              <Image 
                src={main_logo} 
                alt="Logo" 
                priority 
                className="w-full h-auto object-contain"
              />
            </div>
          </Link>

          {/* Middle: Centered Navigation Links (Desktop) */}
          <ul className="hidden md:flex items-center gap-6 lg:gap-8 font-medium text-sm tracking-wide text-zinc-800">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className={`relative py-1 transition-colors duration-200 cursor-pointer ${
                      isActive ? 'text-amber-600 font-bold' : 'hover:text-amber-600'
                    }`}
                  >
                    {link.name}
                    {isActive && (
                      <span className="absolute bottom-0 left-0 w-full h-[2px] bg-amber-600 rounded-full" />
                    )}
                  </Link>
                </li>
              );
            })}
          </ul>

          {/* Right: Action Button & Mobile Toggle */}
          <div className="flex items-center gap-3 sm:gap-4">
            {/* CTA Button */}
            <Link
              href="/contact"
              className="hidden sm:flex items-center gap-1.5 font-bold text-xs sm:text-sm bg-zinc-950 text-white hover:bg-amber-600 py-2.5 px-4 sm:px-5 rounded-lg transition-all duration-300 shadow-sm hover:shadow-md cursor-pointer active:scale-95"
            >
              Let’s Talk <FiArrowUpRight size={18} />
            </Link>

            {/* Mobile Toggle Button */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              aria-label="Toggle Navigation Menu"
              className="md:hidden p-2.5 rounded-lg bg-zinc-950 text-white hover:bg-amber-600 transition-colors duration-200 cursor-pointer focus:outline-none"
            >
              {isOpen ? <FiX size={22} /> : <FiMenu size={22} />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Drawer Backdrop */}
      <div
        className={`fixed inset-0 bg-zinc-950/60 backdrop-blur-sm z-40 md:hidden transition-opacity duration-300 ${
          isOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
        onClick={() => setIsOpen(false)}
      />

      {/* Mobile Right-side Navigation Drawer */}
      <aside
        className={`fixed top-0 right-0 h-full w-[80%] max-w-xs bg-[#FDF4EA] z-50 md:hidden shadow-2xl flex flex-col justify-between p-6 transition-transform duration-300 ease-in-out ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div className="space-y-8">
          {/* Mobile Drawer Header */}
          <div className="flex items-center justify-between pb-4 border-b border-zinc-300/60">
            <span className="text-xs font-bold text-amber-600 uppercase tracking-widest">Navigation</span>
            <button
              onClick={() => setIsOpen(false)}
              className="p-2 rounded-full bg-zinc-200/80 text-zinc-900 hover:bg-amber-600 hover:text-white transition-colors cursor-pointer"
            >
              <FiX size={20} />
            </button>
          </div>

          {/* Nav Links */}
          <ul className="flex flex-col gap-4">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    onClick={() => setIsOpen(false)}
                    className={`flex items-center justify-between text-base font-semibold py-2 px-3 rounded-lg transition-all duration-200 cursor-pointer ${
                      isActive
                        ? 'bg-amber-600/10 text-amber-600 font-bold'
                        : 'text-zinc-800 hover:bg-zinc-200/50 hover:text-amber-600'
                    }`}
                  >
                    <span>{link.name}</span>
                    <FiArrowUpRight className={`text-base ${isActive ? 'text-amber-600' : 'text-zinc-400'}`} />
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>

        {/* Mobile Drawer Bottom Action */}
        <div className="pt-6 border-t border-zinc-300/60 space-y-4">
          <Link
            href="/contact"
            onClick={() => setIsOpen(false)}
            className="flex items-center justify-center gap-2 font-bold text-sm bg-zinc-950 text-white hover:bg-amber-600 py-3 px-4 rounded-xl transition-all duration-300 w-full text-center shadow-md cursor-pointer"
          >
            Let’s Talk <FiArrowUpRight size={18} />
          </Link>
          <p className="text-center text-[11px] text-zinc-500 font-medium">
            Available for MERN & Next.js projects
          </p>
        </div>
      </aside>
    </>
  );
}

const navLinks = [
  { name: 'Home', href: '/' },
  { name: 'About', href: '/about' },
  { name: 'Project', href: '/projects' },
  { name: 'Blog', href: '/blog' },
  { name: 'Contact', href: '/contact' },
];