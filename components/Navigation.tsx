'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';

export default function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 z-50 w-full transition-all duration-300 ${isScrolled
        ? 'bg-black/80 backdrop-blur-md'
        : 'bg-transparent'
        }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6">
        <Link href="/" className="text-xl font-bold text-white sm:text-2xl">
          CORPORATE 100
        </Link>

        <div className="flex items-center gap-3 sm:gap-6">
          <Link
            href="/"
            className="text-sm text-white/90 transition-colors hover:text-white sm:text-base"
          >
            Home
          </Link>
          <Link
            href="/bucket-list"
            className="text-sm text-white/90 transition-colors hover:text-white sm:text-base"
          >
            The List
          </Link>
          <a
            href="mailto:acefortuna@outlook.com"
            className="rounded-full bg-white px-3 py-1.5 text-xs font-semibold text-black transition-all hover:scale-105 hover:shadow-lg hover:shadow-white/25 sm:px-4 sm:py-2 sm:text-sm"
          >
            Contact
          </a>
        </div>
      </div>
    </nav>
  );
}

