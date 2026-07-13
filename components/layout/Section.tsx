'use client';

import React from 'react';
import { motion } from 'framer-motion';

interface SectionProps {
  children: React.ReactNode;
  className?: string;
  id?: string;
}

export const Section: React.FC<SectionProps> = ({ children, className = '', id }) => {
  return (
    <motion.section
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      viewport={{ once: true, margin: '-100px' }}
      className={`py-16 md:py-24 lg:py-32 px-4 md:px-6 lg:px-8 ${className}`}
      id={id}
    >
      <div className="max-w-7xl mx-auto">{children}</div>
    </motion.section>
  );
};
