import React from 'react';
import { motion } from 'framer-motion';
import { ArrowDown } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <section id="hero" className="relative h-screen w-full overflow-hidden flex items-center justify-center">
      {/* Background Layer */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-b from-charcoal-950/30 via-charcoal-950/60 to-charcoal-950 z-10" />
        <img
          src="https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?q=80&w=3000&auto=format&fit=crop"
          alt="Coffee texture"
          className="w-full h-full object-cover opacity-50 scale-105 animate-[spin_60s_linear_infinite_reverse] lg:animate-none origin-center"
          style={{ objectPosition: 'center' }}
        />
        {/* Video Fallback / Parallax Image */}
        <motion.div 
            initial={{ scale: 1.2 }}
            animate={{ scale: 1 }}
            transition={{ duration: 10, ease: "easeOut" }}
            className="absolute inset-0 opacity-40 bg-[url('https://images.unsplash.com/photo-1509042239860-f550ce710b93?q=80&w=2574&auto=format&fit=crop')] bg-cover bg-center mix-blend-overlay"
        />
      </div>

      {/* Content */}
      <div className="relative z-20 text-center px-6 max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.5 }}
          className="mb-6 flex items-center justify-center gap-4"
        >
          <span className="h-[1px] w-12 bg-gold-500/50 inline-block" />
          <span className="font-sans text-gold-400 tracking-[0.3em] text-xs uppercase">Est. 2024</span>
          <span className="h-[1px] w-12 bg-gold-500/50 inline-block" />
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, delay: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="font-display text-5xl md:text-7xl lg:text-9xl text-gold-100 mb-8 tracking-tight leading-none drop-shadow-2xl"
        >
          The Art <span className="font-serif italic text-gold-500 block md:inline">of</span> Silence
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.5 }}
          className="font-serif text-xl md:text-2xl text-white/70 italic max-w-2xl mx-auto leading-relaxed"
        >
          "Where time slows down, and every sip is a curated masterpiece of flavor and aroma."
        </motion.p>

        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 2.5, duration: 1.5 }}
            className="mt-20 flex justify-center"
        >
            <a href="#concierge" className="group flex flex-col items-center gap-3 cursor-pointer">
                <span className="text-gold-300 text-[10px] tracking-[0.2em] uppercase group-hover:text-white transition-colors">Discover</span>
                <div className="w-[1px] h-16 bg-gradient-to-b from-transparent via-gold-500 to-transparent group-hover:h-24 transition-all duration-500 relative">
                    <ArrowDown className="absolute bottom-0 -left-3 text-gold-500 w-6 h-6 animate-bounce opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>
            </a>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;