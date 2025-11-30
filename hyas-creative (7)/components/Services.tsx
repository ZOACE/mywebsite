import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { SERVICES } from '../constants';

const Services: React.FC = () => {
  const [loading, setLoading] = useState(true);

  // Simulate data fetching for "app-like" feel
  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1200);
    return () => clearTimeout(timer);
  }, []);

  return (
    <section className="w-full min-h-screen py-32 px-4 md:px-12 flex flex-col justify-center bg-opm-red relative z-10">
      <motion.h2 
        initial={{ x: -100, opacity: 0 }}
        whileInView={{ x: 0, opacity: 1 }}
        transition={{ duration: 0.5 }}
        viewport={{ once: true }}
        className="font-hero text-8xl md:text-[10vw] text-opm-white mb-20 tracking-tighter uppercase leading-none"
      >
        Our Arsenal
      </motion.h2>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {loading ? (
          // SKELETON LOADING STATE
          Array.from({ length: 4 }).map((_, index) => (
            <div 
              key={`skeleton-${index}`}
              className="h-96 bg-white border-[6px] border-black p-6 flex flex-col justify-between shadow-[12px_12px_0px_0px_rgba(0,0,0,1)] animate-pulse"
            >
              <div className="self-end w-14 h-14 bg-gray-300 rounded-md"></div>
              <div>
                 <div className="h-12 w-3/4 bg-gray-300 mb-4 rounded-sm"></div>
                 <div className="w-full h-1 bg-black mb-4 opacity-20" />
                 <div className="space-y-2">
                    <div className="h-4 w-full bg-gray-300 rounded-sm"></div>
                    <div className="h-4 w-2/3 bg-gray-300 rounded-sm"></div>
                 </div>
              </div>
            </div>
          ))
        ) : (
          // ACTUAL CONTENT
          SERVICES.map((service, index) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 100 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1, duration: 0.4, type: "spring", stiffness: 100 }}
              viewport={{ once: true }}
              whileHover={{ y: -10, rotate: index % 2 === 0 ? 2 : -2 }}
              className="h-96"
            >
              <Link 
                to={service.path}
                className="group relative bg-opm-white border-[6px] border-black p-6 h-full flex flex-col justify-between shadow-[12px_12px_0px_0px_rgba(0,0,0,1)] hover:shadow-[20px_20px_0px_0px_rgba(0,0,0,1)] transition-all duration-300 ease-out cursor-pointer block"
              >
                <div className="absolute top-6 right-6 text-black group-hover:scale-110 transition-transform duration-300">
                  <service.icon size={56} strokeWidth={2.5} />
                </div>
                
                <div className="mt-auto relative z-10">
                  <h3 className="font-hero text-5xl md:text-6xl text-opm-black leading-[0.85] mb-4 uppercase break-words">
                    {service.title}
                  </h3>
                  <div className="w-full h-1 bg-black mb-4 group-hover:w-1/2 transition-all duration-300" />
                  <p className="font-body text-opm-black font-extrabold text-lg leading-tight">
                    {service.description}
                  </p>
                </div>
                
                {/* Hover Overlay Hint */}
                <div className="absolute inset-0 bg-black/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
              </Link>
            </motion.div>
          ))
        )}
      </div>
    </section>
  );
};

export default Services;