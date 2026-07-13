'use client';

import React from 'react';
import { motion } from 'framer-motion';

interface LoadingProps {
  variant?: 'spinner' | 'dots' | 'bars';
  size?: 'sm' | 'md' | 'lg';
}

const sizeMap = {
  sm: 'h-4 w-4',
  md: 'h-8 w-8',
  lg: 'h-12 w-12',
};

export const Loading: React.FC<LoadingProps> = ({ variant = 'spinner', size = 'md' }) => {
  if (variant === 'dots') {
    return (
      <div className="flex gap-2">
        {[0, 1, 2].map((i) => (
          <motion.div
            key={i}
            className={`${sizeMap[size]} bg-violet-600 rounded-full`}
            animate={{
              y: [0, -10, 0],
            }}
            transition={{
              duration: 0.6,
              delay: i * 0.1,
              repeat: Infinity,
            }}
          />
        ))}
      </div>
    );
  }

  if (variant === 'bars') {
    return (
      <div className="flex gap-1 items-center">
        {[0, 1, 2, 3].map((i) => (
          <motion.div
            key={i}
            className="w-1 bg-violet-600 rounded-full"
            animate={{
              height: ['20px', '40px', '20px'],
            }}
            transition={{
              duration: 0.6,
              delay: i * 0.1,
              repeat: Infinity,
            }}
          />
        ))}
      </div>
    );
  }

  return (
    <motion.svg
      className={`${sizeMap[size]} text-violet-600`}
      fill="none"
      viewBox="0 0 24 24"
      animate={{ rotate: 360 }}
      transition={{
        duration: 1,
        repeat: Infinity,
        ease: 'linear',
      }}
    >
      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
    </motion.svg>
  );
};

Loading.displayName = 'Loading';
