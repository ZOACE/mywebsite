import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, CheckCircle } from 'lucide-react';
import { SERVICES } from '../constants';
import Contact from './Contact';

const ServicePage: React.FC = () => {
  const { slug } = useParams();
  // Find service based on path matching the slug
  const service = SERVICES.find(s => s.path === `/${slug}`);

  if (!service) {
    return (
      <div className="w-full h-screen flex flex-col items-center justify-center bg-opm-red text-opm-white font-hero p-4 text-center">
        <h1 className="text-6xl md:text-8xl mb-4">404 ERROR</h1>
        <p className="font-body text-xl mb-8">SERVICE MODULE NOT FOUND</p>
        <Link to="/" className="bg-white text-black px-8 py-3 font-hero text-2xl border-4 border-black hover:bg-black hover:text-white transition-colors">
          RETURN TO BASE
        </Link>
      </div>
    );
  }

  return (
    <div className="w-full min-h-screen bg-opm-red text-opm-white overflow-hidden relative selection:bg-opm-white selection:text-opm-red pt-24 md:pt-32">
      
      {/* Navigation */}
      <div className="fixed top-0 left-0 w-full p-6 z-40 flex justify-between items-center pointer-events-none">
        <Link to="/" className="flex items-center gap-3 group pointer-events-auto">
          <div className="bg-white text-black p-3 rounded-full border-4 border-black group-hover:scale-110 group-hover:rotate-12 transition-all shadow-[4px_4px_0px_0px_rgba(0,0,0,0.5)]">
             <ArrowLeft size={24} strokeWidth={3} />
          </div>
          <span className="font-hero text-2xl md:text-3xl uppercase tracking-wider text-white drop-shadow-[2px_2px_0px_rgba(0,0,0,1)]">
            Back
          </span>
        </Link>
      </div>

      <main className="px-4 md:px-12 max-w-7xl mx-auto relative z-10">
        {/* Header */}
        <motion.div
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6, ease: "circOut" }}
          className="mb-16 md:mb-24"
        >
            <div className="inline-block border-4 border-white px-4 py-1 mb-6 rotate-2 shadow-[4px_4px_0px_0px_rgba(0,0,0,0.2)]">
                 <h3 className="font-body font-black text-lg md:text-2xl uppercase tracking-[0.3em]">
                    Service Module // 0{service.id}
                 </h3>
            </div>
            <h1 className="font-hero text-[18vw] md:text-[10vw] leading-[0.8] tracking-tighter uppercase drop-shadow-[8px_8px_0px_rgba(0,0,0,0.3)]">
                {service.title}
            </h1>
            <div className="mt-6 md:mt-8">
                <h2 className="font-hero text-3xl md:text-5xl text-black bg-white inline-block px-6 py-2 leading-none transform -rotate-1 border-4 border-black box-decoration-clone shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]">
                    {service.longTitle}
                </h2>
            </div>
        </motion.div>

        {/* Content Split */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24 mb-32">
            <motion.div
                initial={{ x: -50, opacity: 0 }}
                whileInView={{ x: 0, opacity: 1 }}
                viewport={{ once: true }}
                className="bg-black border-[6px] border-white p-8 md:p-12 shadow-[16px_16px_0px_0px_#FFF]"
            >
                <div className="mb-8 p-4 bg-opm-red inline-block border-4 border-white rounded-full">
                    <service.icon size={64} className="text-white" strokeWidth={1.5} />
                </div>
                <p className="font-body text-xl md:text-2xl font-bold leading-relaxed text-gray-200">
                    {service.details}
                </p>
            </motion.div>

            <motion.div
                 initial={{ x: 50, opacity: 0 }}
                 whileInView={{ x: 0, opacity: 1 }}
                 viewport={{ once: true }}
                 className="flex flex-col justify-center"
            >
                <h3 className="font-hero text-5xl md:text-6xl mb-8 uppercase text-white drop-shadow-md">
                    Dominance Factors
                </h3>
                <ul className="space-y-6">
                    {service.benefits?.map((benefit, i) => (
                        <motion.li 
                            key={i}
                            initial={{ opacity: 0, x: 20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            transition={{ delay: i * 0.1 }}
                            className="flex items-center gap-4 group cursor-default"
                        >
                            <CheckCircle className="text-black fill-white flex-shrink-0 w-8 h-8 group-hover:scale-125 transition-transform" />
                            <span className="font-hero text-2xl md:text-4xl uppercase tracking-wide group-hover:translate-x-2 transition-transform border-b-2 border-transparent group-hover:border-white">
                                {benefit}
                            </span>
                        </motion.li>
                    ))}
                </ul>
            </motion.div>
        </div>
      </main>

      {/* Integrated Contact Section */}
      <div className="border-t-[12px] border-white bg-opm-red">
          <Contact />
      </div>
    </div>
  );
};

export default ServicePage;