import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Coffee } from 'lucide-react';

const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Maison', href: '#hero' },
    { name: 'Menu', href: '#menu' },
    { name: 'Le Sommelier', href: '#concierge' },
    { name: 'Reservations', href: '#reservations' },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled || isMobileMenuOpen
          ? 'bg-charcoal-950/90 backdrop-blur-lg border-b border-white/5 py-4'
          : 'bg-transparent py-8'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        {/* Logo */}
        <a href="#" className="flex items-center gap-3 group">
          <div className="p-2 border border-gold-500/30 rounded-full group-hover:border-gold-400 transition-colors">
             <Coffee className="w-6 h-6 text-gold-500" />
          </div>
          <div className="flex flex-col">
            <span className="font-display font-bold text-2xl tracking-widest text-gold-100 uppercase">
              Lumière
            </span>
            <span className="text-[0.6rem] tracking-[0.4em] text-gold-400 uppercase opacity-80">
              & Co.
            </span>
          </div>
        </a>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-12">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="font-sans text-xs font-medium tracking-[0.2em] text-white/70 hover:text-gold-400 transition-colors uppercase relative group"
            >
              {link.name}
              <span className="absolute -bottom-2 left-0 w-0 h-[1px] bg-gold-500 transition-all duration-300 group-hover:w-full" />
            </a>
          ))}
          <button className="px-6 py-2 border border-gold-500 text-gold-400 font-serif text-sm italic hover:bg-gold-500 hover:text-charcoal-900 transition-all duration-500">
            Book a Table
          </button>
        </div>

        {/* Mobile Toggle */}
        <button
          className="md:hidden text-gold-100"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 w-full bg-charcoal-950 border-b border-white/10 md:hidden flex flex-col items-center py-10 gap-8 shadow-2xl"
          >
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setIsMobileMenuOpen(false)}
                className="font-display text-xl text-gold-100 hover:text-gold-400 tracking-widest"
              >
                {link.name}
              </a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;