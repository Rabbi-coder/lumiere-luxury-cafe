import React from 'react';
import { Instagram, Facebook, Twitter } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-charcoal-950 py-20 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-10">
        
        <div className="text-center md:text-left">
          <h2 className="font-display text-2xl text-gold-100 mb-2">Lumière & Co.</h2>
          <p className="font-serif text-white/40 text-sm italic">Paris  •  New York  •  Tokyo</p>
        </div>

        <div className="flex gap-8">
            <a href="#" className="text-white/40 hover:text-gold-500 transition-colors"><Instagram className="w-5 h-5" /></a>
            <a href="#" className="text-white/40 hover:text-gold-500 transition-colors"><Facebook className="w-5 h-5" /></a>
            <a href="#" className="text-white/40 hover:text-gold-500 transition-colors"><Twitter className="w-5 h-5" /></a>
        </div>

        <div className="text-center md:text-right">
          <p className="font-sans text-xs text-white/30 tracking-widest uppercase mb-1">© 2024 Lumière Holdings</p>
          <p className="font-sans text-[10px] text-white/20">Crafted by Code</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;