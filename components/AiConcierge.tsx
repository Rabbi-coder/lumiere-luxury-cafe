import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, Send, Loader2, Wine } from 'lucide-react';
import { getCoffeeRecommendation, RecommendationResult } from '../services/geminiService';

const AiConcierge: React.FC = () => {
  const [mood, setMood] = useState('');
  const [preference, setPreference] = useState('');
  const [loading, setLoading] = useState(false);
  const [recommendation, setRecommendation] = useState<RecommendationResult | null>(null);

  const handleConsultation = async () => {
    if (!mood || !preference) return;
    setLoading(true);
    setRecommendation(null);
    
    // Simulate minimum luxury wait time for effect
    const [result] = await Promise.all([
        getCoffeeRecommendation(mood, preference),
        new Promise(resolve => setTimeout(resolve, 2000))
    ]);
    
    setRecommendation(result);
    setLoading(false);
  };

  return (
    <section id="concierge" className="py-32 px-6 bg-charcoal-900 relative overflow-hidden">
      {/* Background patterns */}
      <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-5 pointer-events-none" />
      
      <div className="max-w-4xl mx-auto relative z-10">
        <div className="text-center mb-16">
          <motion.div
            initial={{ scale: 0 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true }}
            className="w-16 h-16 mx-auto bg-gradient-to-br from-gold-400 to-gold-700 rounded-full flex items-center justify-center mb-6 shadow-[0_0_30px_rgba(212,175,55,0.3)]"
          >
            <Sparkles className="text-charcoal-950 w-8 h-8" />
          </motion.div>
          <h2 className="font-display text-4xl md:text-5xl text-gold-100 mb-4">Aurum</h2>
          <p className="font-serif text-white/60 text-lg italic">Your Digital Coffee Sommelier</p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Input Area */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <div className="space-y-2">
              <label className="font-sans text-xs tracking-widest text-gold-400 uppercase block">Current Mood</label>
              <input
                type="text"
                value={mood}
                onChange={(e) => setMood(e.target.value)}
                placeholder="e.g. Melancholic, Energetic, Reflective..."
                className="w-full bg-transparent border-b border-white/20 py-3 text-white font-serif text-xl focus:outline-none focus:border-gold-500 transition-colors placeholder-white/20"
              />
            </div>
            <div className="space-y-2">
              <label className="font-sans text-xs tracking-widest text-gold-400 uppercase block">Taste Preference</label>
              <input
                type="text"
                value={preference}
                onChange={(e) => setPreference(e.target.value)}
                placeholder="e.g. Nutty, Floral, Not too sweet..."
                className="w-full bg-transparent border-b border-white/20 py-3 text-white font-serif text-xl focus:outline-none focus:border-gold-500 transition-colors placeholder-white/20"
              />
            </div>

            <button
              onClick={handleConsultation}
              disabled={loading || !mood || !preference}
              className="group flex items-center gap-4 px-8 py-4 bg-gold-900/20 border border-gold-500/50 hover:bg-gold-500 hover:text-charcoal-900 transition-all duration-500 rounded-sm w-full md:w-auto justify-center"
            >
              <span className="font-sans tracking-widest text-sm uppercase text-gold-100 group-hover:text-charcoal-900">Consult Sommelier</span>
              {loading ? <Loader2 className="animate-spin w-4 h-4" /> : <Send className="w-4 h-4" />}
            </button>
          </motion.div>

          {/* Output Area */}
          <div className="relative min-h-[300px] flex items-center justify-center">
            <AnimatePresence mode="wait">
              {loading && (
                <motion.div
                  key="loader"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="absolute inset-0 flex flex-col items-center justify-center text-gold-400/50 gap-4"
                >
                  <div className="w-24 h-24 border border-gold-500/20 rounded-full flex items-center justify-center relative">
                    <div className="absolute inset-0 border-t border-gold-500 rounded-full animate-spin" />
                    <Wine className="w-8 h-8 opacity-50" />
                  </div>
                  <p className="font-serif italic text-sm tracking-widest">Curating excellence...</p>
                </motion.div>
              )}

              {recommendation && !loading && (
                <motion.div
                  key="result"
                  initial={{ opacity: 0, scale: 0.9, filter: "blur(10px)" }}
                  animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
                  transition={{ duration: 0.8, ease: "easeOut" }}
                  className="bg-gradient-to-b from-white/5 to-transparent p-8 border border-white/10 relative overflow-hidden w-full"
                >
                  <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-gold-500 to-transparent" />
                  
                  <span className="font-sans text-[10px] tracking-[0.3em] text-gold-500 uppercase block mb-4 text-center">Excellent Choice</span>
                  
                  <h3 className="font-display text-3xl text-center text-white mb-6">{recommendation.drinkName}</h3>
                  
                  <p className="font-serif text-lg text-white/80 italic text-center leading-relaxed mb-8">
                    "{recommendation.description}"
                  </p>
                  
                  <div className="flex items-center justify-center gap-3 border-t border-white/10 pt-6">
                    <span className="font-sans text-xs text-gold-400 uppercase tracking-widest">Pairing:</span>
                    <span className="font-serif text-white">{recommendation.pairing}</span>
                  </div>

                  {/* Shine effect */}
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent -skew-x-12 translate-x-[-200%] animate-[shimmer_3s_infinite]" />
                </motion.div>
              )}
              
              {!loading && !recommendation && (
                <motion.div 
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="text-center opacity-20 pointer-events-none"
                >
                    <Wine className="w-32 h-32 mx-auto text-white mb-4" />
                    <p className="font-display text-2xl tracking-widest uppercase">Awaiting Input</p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AiConcierge;