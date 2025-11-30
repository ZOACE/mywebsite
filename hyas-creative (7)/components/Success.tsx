import React, { useEffect, useRef, useState } from 'react';
import { motion, useInView, useSpring, useTransform } from 'framer-motion';
import { STATS } from '../constants';

const Counter = ({ value, suffix = "" }: { value: number, suffix?: string }) => {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const springValue = useSpring(0, { bounce: 0, duration: 2000 });
  const displayValue = useTransform(springValue, (current) => Math.round(current));

  useEffect(() => {
    if (inView) {
      springValue.set(value);
    }
  }, [inView, value, springValue]);

  const [display, setDisplay] = useState("0");

  useEffect(() => {
    const unsubscribe = displayValue.on("change", (latest) => {
      setDisplay(latest.toFixed(0));
    });
    return unsubscribe;
  }, [displayValue]);

  return (
    <span ref={ref} className="font-hero text-8xl md:text-[10rem] leading-none text-opm-white">
      {display}{suffix}
    </span>
  );
};

const Success: React.FC = () => {
  return (
    <section className="w-full py-24 px-4 bg-opm-red text-center">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 md:gap-y-32">
          {STATS.map((stat, index) => (
            <motion.div 
              key={stat.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
              className="flex flex-col items-center justify-center"
            >
              <Counter value={stat.value} suffix={stat.suffix} />
              <h4 className="font-body font-black text-2xl md:text-3xl bg-opm-white text-opm-red px-6 py-2 uppercase transform -rotate-2 inline-block shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] border-2 border-black">
                {stat.label}
              </h4>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Success;