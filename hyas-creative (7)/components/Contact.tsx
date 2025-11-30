import React from 'react';
import { motion } from 'framer-motion';
import { Mail, MessageCircle } from 'lucide-react';
import { SOCIALS, CONTACT_EMAIL } from '../constants';

const Contact: React.FC = () => {
  return (
    <section className="w-full min-h-[90vh] py-24 px-4 flex flex-col items-center justify-center bg-opm-red relative overflow-hidden">
      
      {/* Background Decor */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-5">
        <span className="font-hero text-[40vw] text-black leading-none">HYAS</span>
      </div>

      <motion.div 
        initial={{ scale: 0.5, opacity: 0 }}
        whileInView={{ scale: 1, opacity: 1 }}
        transition={{ type: "spring", stiffness: 200, damping: 20 }}
        viewport={{ once: true }}
        className="z-10 text-center mb-20"
      >
        <a 
          href={`mailto:${CONTACT_EMAIL}`}
          className="group flex flex-col items-center"
        >
          <div className="bg-opm-white p-10 md:p-14 rounded-full border-[8px] border-black shadow-[20px_20px_0px_0px_rgba(0,0,0,1)] hover:shadow-[10px_10px_0px_0px_rgba(0,0,0,1)] hover:translate-x-2 hover:translate-y-2 transition-all duration-300">
            <Mail className="w-24 h-24 md:w-32 md:h-32 text-opm-red group-hover:rotate-12 transition-transform duration-300" strokeWidth={1.5} />
          </div>
          <span className="mt-12 font-hero text-4xl md:text-7xl text-opm-white group-hover:text-black group-hover:bg-white px-4 transition-colors duration-300">
            {CONTACT_EMAIL}
          </span>
        </a>
      </motion.div>

      <div className="z-10 flex flex-wrap gap-8 justify-center items-center">
        <motion.a
          href="#"
          initial={{ y: 50, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          whileHover={{ scale: 1.1, rotate: 5 }}
          className="bg-[#25D366] p-5 rounded-full border-4 border-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] hover:shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] transition-all"
        >
          <MessageCircle className="w-8 h-8 text-white fill-current" />
        </motion.a>

        {SOCIALS.map((social, index) => (
          <motion.a
            key={social.id}
            href={social.url}
            initial={{ y: 50, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ delay: index * 0.1 }}
            whileHover={{ scale: 1.1, rotate: -5 }}
            className="bg-opm-white p-5 rounded-full border-4 border-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] hover:shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] transition-all"
          >
            <social.icon className="w-8 h-8 text-black" />
          </motion.a>
        ))}
      </div>

      <footer className="absolute bottom-6 w-full text-center">
        <p className="text-opm-white/50 font-hero text-lg tracking-widest uppercase">
          © {new Date().getFullYear()} HYAS CREATIVE / CLASS S RANK 1
        </p>
      </footer>
    </section>
  );
};

export default Contact;