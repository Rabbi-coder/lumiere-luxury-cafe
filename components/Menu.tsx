import React from 'react';
import { motion } from 'framer-motion';

interface MenuItemProps {
  name: string;
  description: string;
  price: string;
  delay: number;
}

const MenuItem: React.FC<MenuItemProps> = ({ name, description, price, delay }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.6, delay }}
    className="group relative flex justify-between items-baseline border-b border-white/5 py-6 hover:border-gold-500/30 transition-colors"
  >
    <div className="flex flex-col">
      <h3 className="font-display text-lg text-gold-100 group-hover:text-gold-400 transition-colors duration-300">{name}</h3>
      <p className="font-serif text-white/50 text-sm italic mt-1 group-hover:text-white/70 transition-colors">{description}</p>
    </div>
    <div className="flex items-baseline gap-1">
      <span className="font-sans text-xs text-gold-600">$</span>
      <span className="font-display text-xl text-gold-200">{price}</span>
    </div>
    <div className="absolute left-0 bottom-0 w-0 h-[1px] bg-gold-500 transition-all duration-500 group-hover:w-full" />
  </motion.div>
);

const MenuSection: React.FC<{ title: string; items: any[] }> = ({ title, items }) => (
  <div className="mb-16">
    <motion.h2 
      initial={{ opacity: 0, x: -20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      className="font-display text-3xl text-white mb-8 flex items-center gap-4"
    >
      {title}
      <span className="h-[1px] flex-grow bg-white/10" />
    </motion.h2>
    <div className="grid md:grid-cols-2 gap-x-16 gap-y-4">
      {items.map((item, index) => (
        <MenuItem key={item.name} {...item} delay={index * 0.1} />
      ))}
    </div>
  </div>
);

const Menu: React.FC = () => {
  const coffeeItems = [
    { name: "Gold Leaf Espresso", description: "Single origin Ristretto, 24k edible gold leaf.", price: "12" },
    { name: "Velvet Latte", description: "Madagascan vanilla bean, oat milk, lavender mist.", price: "9" },
    { name: "Smoked Maple Cold Brew", description: "Cherry wood smoked, maple foam, nutmeg.", price: "11" },
    { name: "Saffron Cortado", description: "Spanish saffron infused milk, espresso.", price: "14" },
  ];

  const pastryItems = [
    { name: "Pistachio Éclair", description: "Iranian pistachio cream, choux pastry, white chocolate.", price: "10" },
    { name: "Midnight Truffle Tart", description: "70% dark chocolate, sea salt, gold dust.", price: "12" },
    { name: "Rosewater Croissant", description: "Laminated dough, rosewater glaze, candied petals.", price: "8" },
  ];

  return (
    <section id="menu" className="py-32 px-6 bg-charcoal-950 relative">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-24">
            <span className="font-sans text-gold-500 text-xs tracking-[0.4em] uppercase">The Collection</span>
            <h2 className="font-display text-5xl md:text-6xl text-gold-100 mt-4">Curated Tastes</h2>
        </div>
        
        <MenuSection title="Signatures" items={coffeeItems} />
        <MenuSection title="Pâtisserie" items={pastryItems} />
      </div>
      
      {/* Decorative Element */}
      <div className="absolute top-20 right-0 w-64 h-64 bg-gold-600/10 blur-[100px] rounded-full pointer-events-none" />
      <div className="absolute bottom-20 left-0 w-96 h-96 bg-purple-900/10 blur-[120px] rounded-full pointer-events-none" />
    </section>
  );
};

export default Menu;