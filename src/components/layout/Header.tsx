'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Target, Menu, X } from 'lucide-react';
import { cn } from '@/lib/utils';

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <header
        className={cn(
          'fixed top-0 inset-x-0 z-50 transition-all duration-300 border-b',
          isScrolled
            ? 'bg-primary-dark/95 backdrop-blur-md py-4 border-stone-800 shadow-xl'
            : 'bg-transparent py-6 border-transparent'
        )}
      >
        <div className="container mx-auto px-6 max-w-7xl flex items-center justify-between">
          
          <Link href="/" className="inline-flex items-center gap-3 group tracking-wide z-50">
            <span className={cn('w-10 h-10 rounded-full flex items-center justify-center transition-colors duration-300', isScrolled ? 'bg-accent-gold-dark/20 text-accent-gold group-hover:bg-accent-gold group-hover:text-primary-dark' : 'bg-white/10 text-white group-hover:bg-white group-hover:text-primary-dark')}>
              <Target className="w-5 h-5" />
            </span>
            <span className="font-serif text-xl text-white">The Fairway Trust</span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8">
            <Link href="/charities" className="text-sm font-medium text-stone-300 hover:text-white transition-colors">
              The Directory
            </Link>
            <Link href="/#how-it-works" className="text-sm font-medium text-stone-300 hover:text-white transition-colors">
              How It Works
            </Link>
            <div className="w-px h-4 bg-stone-700" />
            <Link href="/login" className="text-sm font-medium text-stone-300 hover:text-white transition-colors">
              Sign In
            </Link>
            <Link href="/pricing" className="px-6 py-2.5 bg-accent-gold text-primary-dark text-sm font-medium tracking-wide transition-all hover:bg-white">
              Subscribe Now
            </Link>
          </nav>

          {/* Mobile Toggle */}
          <button 
            className="md:hidden text-white z-50 p-2"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      <div 
        className={cn(
          "fixed inset-0 bg-primary-dark z-40 flex flex-col items-center justify-center gap-8 transition-transform duration-500 ease-in-out md:hidden",
          isMenuOpen ? "translate-x-0" : "translate-x-full"
        )}
      >
        <Link href="/charities" onClick={() => setIsMenuOpen(false)} className="text-2xl font-serif text-white hover:text-accent-gold">
          The Directory
        </Link>
        <Link href="/#how-it-works" onClick={() => setIsMenuOpen(false)} className="text-2xl font-serif text-white hover:text-accent-gold">
          How It Works
        </Link>
        <Link href="/login" onClick={() => setIsMenuOpen(false)} className="text-xl font-medium text-stone-300 border border-stone-700 px-8 py-3 rounded-full hover:bg-white hover:text-primary-dark">
          Sign In
        </Link>
        <Link href="/pricing" onClick={() => setIsMenuOpen(false)} className="text-xl font-medium bg-accent-gold text-primary-dark px-8 py-3 rounded-full shadow-xl">
          Subscribe Now
        </Link>
      </div>
    </>
  );
}
