import React from 'react';
import { motion } from 'motion/react';
import { Sparkles, Layers, Cpu } from 'lucide-react';

export function Capabilities() {
  const list = [
    {
      icon: Sparkles,
      title: 'Brand Identity',
      desc: 'Formulating unforgettable visual frameworks, bespoke wordmarks, and modular assets across physical and digital spaces.',
      tags: ['Corporate Systems', 'Packaging', 'Styleguides']
    },
    {
      icon: Layers,
      title: 'Editorial & Print',
      desc: 'Crafting high-culture lookbooks, annual reviews, and posters featuring strict grid layouts and tactile typographic contrasts.',
      tags: ['Book Design', 'Posters', 'Typography']
    },
    {
      icon: Cpu,
      title: 'UI/UX Architecture',
      desc: 'Engineering high-contrast web and mobile layouts with clean information flows, real-time charts, and minimal styling.',
      tags: ['Design Systems', 'Web Applications', 'Prototypes']
    }
  ];

  return (
    <section id="capabilities" className="py-24 md:py-28 bg-[#050505] text-[#FAF6F0] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-12 w-full space-y-14 relative z-10">
        <div className="max-w-2xl space-y-4">
          <motion.h2
            initial={{ filter: 'blur(10px)', opacity: 0, y: 20 }}
            whileInView={{ filter: 'blur(0px)', opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: 'easeOut' }}
            className="text-4xl sm:text-6xl font-serif font-light tracking-tight text-white leading-tight"
          >
            Capabilities designed <br />
            <span className="italic font-light opacity-90">to capture retention.</span>
          </motion.h2>

          <motion.p
            initial={{ filter: 'blur(10px)', opacity: 0, y: 20 }}
            whileInView={{ filter: 'blur(0px)', opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: 'easeOut', delay: 0.1 }}
            className="text-white/60 text-sm sm:text-base font-light max-w-xl leading-relaxed"
          >
            I merge Swiss typographic discipline with clean modern styling to build high-impact digital products and tactile print assets.
          </motion.p>
        </div>

        {/* Capabilities Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {list.map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={idx}
                initial={{ filter: 'blur(10px)', opacity: 0, y: 20 }}
                whileInView={{ filter: 'blur(0px)', opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{ duration: 0.7, ease: 'easeOut', delay: idx * 0.12 }}
                className="liquid-glass group p-8 rounded-2xl flex flex-col justify-between space-y-10 border border-white/10 hover:border-white/25 transition-all duration-300 min-h-[290px]"
              >
                <div className="space-y-5">
                  <Icon className="w-5 h-5 text-white/80 group-hover:text-white transition-colors" />

                  <div className="space-y-3">
                    <h3 className="text-xl font-serif font-medium text-white tracking-wide">
                      {item.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-white/60 leading-relaxed font-light">
                      {item.desc}
                    </p>
                  </div>
                </div>

                {/* Comma-separated plain text focus areas (zero pills) */}
                <p className="text-xs text-stone-400 pt-4 border-t border-white/10 font-light">
                  {item.tags.join(', ')}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
