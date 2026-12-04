import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface HeaderProps {
  currentPath: string;
  onNavigate: (path: string) => void;
  onOpenToast?: (text: string, type: 'success' | 'info') => void;
}

export default function Header({ currentPath, onNavigate }: HeaderProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 25);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { label: 'Home', href: '/', isActive: currentPath === '/' },
    { label: 'Work', href: '/work', isActive: currentPath.startsWith('/work') },
    { label: 'About', href: '/about', isActive: currentPath === '/about' },
    { label: 'Contact', href: '/contact', isActive: currentPath === '/contact' },
  ];

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          isScrolled
            ? 'bg-[#0C0C0C]/90 backdrop-blur-md border-b border-white/10 py-3.5'
            : 'bg-transparent border-b border-transparent py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-12 w-full flex justify-between items-center gap-8">
          {/* Zone 1: Single-element Brand Wordmark */}
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/');
            }}
            className="text-base font-serif font-bold tracking-wider text-white whitespace-nowrap shrink-0 cursor-pointer"
          >
            PRECIOUS.
          </a>

          {/* Zone 2: Clean Typography Nav Links */}
          <nav className="hidden md:flex items-center gap-8">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(item.href);
                }}
                className={`text-xs font-medium tracking-wider uppercase whitespace-nowrap shrink-0 pb-1 border-b transition-colors cursor-pointer ${
                  item.isActive
                    ? 'text-white border-white'
                    : 'text-stone-400 hover:text-white border-transparent hover:border-white/40'
                }`}
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Zone 3: Single Primary Action */}
          <div className="hidden md:flex items-center shrink-0">
            <button
              onClick={() => onNavigate('/contact')}
              className="text-xs font-semibold tracking-wider uppercase px-4 py-2 rounded-lg border border-white/20 hover:border-white text-white hover:bg-white hover:text-stone-950 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Start Project
            </button>
          </div>

          {/* Mobile Menu Switch */}
          <button
            onClick={() => setMobileMenuOpen(true)}
            className="md:hidden text-white hover:text-white/80 p-2 rounded-lg transition-colors cursor-pointer"
            aria-label="Open Navigation Menu"
          >
            <Menu className="w-5 h-5" />
          </button>
        </div>
      </header>

      {/* Mobile Drawer Overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 bg-[#0C0C0C]/98 backdrop-blur-xl z-50 flex flex-col justify-center items-center gap-8 text-2xl sm:text-3xl font-serif font-light tracking-wide uppercase text-white"
          >
            <button
              onClick={() => setMobileMenuOpen(false)}
              className="absolute top-6 right-6 text-white/60 hover:text-white p-2 transition-colors cursor-pointer"
              aria-label="Close Menu"
            >
              <X className="w-8 h-8" />
            </button>

            <a
              href="/"
              className={`hover:text-stone-300 transition-colors cursor-pointer ${
                currentPath === '/' ? 'text-white font-bold underline underline-offset-8' : 'text-stone-400'
              }`}
              onClick={(e) => {
                e.preventDefault();
                setMobileMenuOpen(false);
                onNavigate('/');
              }}
            >
              Home
            </a>

            <a
              href="/work"
              className={`hover:text-stone-300 transition-colors cursor-pointer ${
                currentPath.startsWith('/work') ? 'text-white font-bold underline underline-offset-8' : 'text-stone-400'
              }`}
              onClick={(e) => {
                e.preventDefault();
                setMobileMenuOpen(false);
                onNavigate('/work');
              }}
            >
              Portfolio Work
            </a>

            <a
              href="/about"
              className={`hover:text-stone-300 transition-colors cursor-pointer ${
                currentPath === '/about' ? 'text-white font-bold underline underline-offset-8' : 'text-stone-400'
              }`}
              onClick={(e) => {
                e.preventDefault();
                setMobileMenuOpen(false);
                onNavigate('/about');
              }}
            >
              About & Philosophy
            </a>

            <a
              href="/contact"
              className={`hover:text-stone-300 transition-colors cursor-pointer ${
                currentPath === '/contact' ? 'text-white font-bold underline underline-offset-8' : 'text-stone-400'
              }`}
              onClick={(e) => {
                e.preventDefault();
                setMobileMenuOpen(false);
                onNavigate('/contact');
              }}
            >
              Consultation
            </a>

            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onNavigate('/contact');
              }}
              className="border border-white text-xs uppercase tracking-[0.2em] font-bold px-8 py-3.5 mt-4 rounded-lg hover:bg-white hover:text-stone-900 transition-all text-white cursor-pointer"
            >
              Start Project Inquiry
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
export { Header };
