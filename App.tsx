import React, { useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Menu from './components/Menu';
import AiConcierge from './components/AiConcierge';
import Footer from './components/Footer';

const App: React.FC = () => {
  
  // Smooth scroll behavior for anchor links
  useEffect(() => {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
      anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const href = anchor.getAttribute('href');
        if (href) {
            document.querySelector(href)?.scrollIntoView({
                behavior: 'smooth'
            });
        }
      });
    });
  }, []);

  return (
    <div className="bg-charcoal-950 min-h-screen text-gold-100 selection:bg-gold-500 selection:text-charcoal-900">
      <Navbar />
      <main>
        <Hero />
        
        {/* Transitional Spacer */}
        <div className="h-24 bg-gradient-to-b from-transparent to-charcoal-950 relative z-10 -mt-24" />
        
        <Menu />
        
        {/* Parallax Divider */}
        <div className="h-[50vh] bg-[url('https://images.unsplash.com/photo-1447933601403-0c6688de566e?q=80&w=2561&auto=format&fit=crop')] bg-fixed bg-cover bg-center flex items-center justify-center relative">
            <div className="absolute inset-0 bg-black/60" />
            <div className="relative z-10 text-center p-8 border border-white/20 bg-black/40 backdrop-blur-sm max-w-2xl">
                <p className="font-display text-3xl md:text-4xl text-white leading-relaxed">
                    "Coffee is a language in itself."
                </p>
                <p className="font-sans text-gold-400 text-xs tracking-[0.3em] uppercase mt-6">- Jackie Chan</p>
            </div>
        </div>

        <AiConcierge />
        
        <section id="reservations" className="py-32 px-6 text-center">
            <h2 className="font-display text-4xl text-white mb-8">Reserve Your Moment</h2>
            <p className="font-serif text-white/60 mb-12 max-w-lg mx-auto">Join us for an unforgettable sensory experience. Reservations are recommended for our tasting menu.</p>
            <button className="px-12 py-4 border border-gold-500 text-gold-400 font-display tracking-widest hover:bg-gold-500 hover:text-charcoal-950 transition-all duration-500 uppercase text-sm">
                Book Table
            </button>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default App;