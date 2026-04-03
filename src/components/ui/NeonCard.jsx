import React from 'react';
import { motion } from 'framer-motion';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs) {
  return twMerge(clsx(inputs));
}

const NeonCard = ({ children, className, glowColor = 'green', ...props }) => {
  const glowClasses = {
    green: 'hover:shadow-neon-green border-neon-green/30',
    blue: 'hover:shadow-neon-blue border-neon-blue/30',
    yellow: 'hover:shadow-neon-yellow border-neon-yellow/30',
    crimson: 'hover:shadow-neon-crimson border-neon-crimson/30',
  };

  return (
    <motion.div
      whileHover={{ y: -2 }}
      className={cn(
        'glass rounded-xl p-6 transition-all duration-300',
        'border',
        glowClasses[glowColor],
        className
      )}
      {...props}
    >
      {children}
    </motion.div>
  );
};

export default NeonCard;
