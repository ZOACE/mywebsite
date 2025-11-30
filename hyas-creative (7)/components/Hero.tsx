import React from 'react';
import { motion } from 'framer-motion';

const Hero: React.FC = () => {
  return (
    <section className="h-screen w-full flex flex-col items-center justify-center overflow-hidden bg-opm-red relative">
      <motion.div
        initial={{ scale: 3, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ 
          duration: 0.4,
          ease: [0.22, 1, 0.36, 1], // Custom ease for "impact" feel
        }}
        className="flex flex-col items-center justify-center leading-none z-10 w-full"
      >
        <h1 className="font-hero text-[24vw] leading-[0.75] tracking-tighter text-opm-white select-none drop-shadow-[8px_8px_0px_rgba(0,0,0,0.3)]">
          HYAS
        </h1>
        <h1 className="font-hero text-[16vw] leading-[0.75] tracking-tighter text-opm-white select-none drop-shadow-[8px_8px_0px_rgba(0,0,0,0.3)]">
          CREATIVE
        </h1>
      </motion.div>

      <motion.div 
        initial={{ y: 50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.6, duration: 0.5 }}
        className="absolute bottom-12 font-hero text-2xl tracking-[0.2em] text-opm-white uppercase border-4 border-opm-white bg-opm-red px-6 py-2 rotate-2 hover:rotate-0 transition-transform cursor-default"
      >
        Scroll for Impact
      </motion.div>
    </section>
  );
};

export default Hero;