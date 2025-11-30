import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { TEAM } from '../constants';
import { TeamMember } from '../types';

const TeamMemberCard: React.FC<{ member: TeamMember; index: number }> = ({ member, index }) => {
  const [isLoaded, setIsLoaded] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      whileInView={{ opacity: 1, scale: 1 }}
      transition={{ delay: index * 0.1, duration: 0.4, type: "spring", stiffness: 50 }}
      viewport={{ once: true }}
      whileHover={{ y: -10 }}
      className="relative group"
    >
      <div className="relative w-full aspect-[4/5] overflow-hidden border-[6px] border-opm-white bg-black shadow-[12px_12px_0px_0px_rgba(0,0,0,1)]">
        
        {/* Skeleton Loader */}
        {!isLoaded && (
          <div className="absolute inset-0 bg-neutral-900 animate-pulse z-10 flex items-center justify-center">
            <div className="w-12 h-12 border-4 border-opm-red border-t-transparent rounded-full animate-spin"></div>
          </div>
        )}

        <img 
          src={member.imageUrl} 
          alt={member.name}
          onLoad={() => setIsLoaded(true)}
          className={`w-full h-full object-cover grayscale contrast-[1.4] brightness-90 group-hover:grayscale-0 group-hover:scale-110 transition-all duration-700 ease-in-out ${isLoaded ? 'opacity-100' : 'opacity-0'}`}
        />
        
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-transparent opacity-60 pointer-events-none" />
        
        <div className="absolute bottom-0 left-0 w-full p-6 z-20">
          <h3 className="font-hero text-5xl text-opm-white uppercase tracking-wide leading-none mb-2 drop-shadow-md">
            {member.name}
          </h3>
          <div className="inline-block bg-opm-red px-3 py-1 border-2 border-white transform -rotate-2">
            <p className="font-body font-black text-white tracking-widest text-sm uppercase">
              {member.role}
            </p>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

const Team: React.FC = () => {
  return (
    <section className="w-full min-h-screen py-32 px-4 md:px-12 flex flex-col justify-center bg-opm-red overflow-hidden">
      <div className="flex flex-col items-end mb-24 border-b-8 border-opm-white pb-6">
        <motion.h2 
          initial={{ x: 100, opacity: 0 }}
          whileInView={{ x: 0, opacity: 1 }}
          viewport={{ once: true }}
          className="font-hero text-8xl md:text-[10vw] text-opm-white tracking-tighter uppercase text-right leading-none"
        >
          The Heroes
        </motion.h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
        {TEAM.map((member, index) => (
          <TeamMemberCard key={member.id} member={member} index={index} />
        ))}
      </div>
    </section>
  );
};

export default Team;