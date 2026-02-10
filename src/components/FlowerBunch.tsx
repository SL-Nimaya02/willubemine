import React from 'react';
import { motion } from 'framer-motion';
export function FlowerBunch({ className = '' }: {className?: string;}) {
  const flowerVariants = {
    hidden: {
      scale: 0,
      opacity: 0
    },
    visible: (i: number) => ({
      scale: 1,
      opacity: 1,
      transition: {
        delay: i * 0.2,
        type: 'spring',
        stiffness: 200,
        damping: 15
      }
    })
  };
  return (
    <div className={`relative ${className}`}>
      <svg viewBox="0 0 200 200" className="w-full h-full drop-shadow-xl">
        {/* Stems */}
        <path
          d="M100,180 Q100,140 80,100"
          stroke="#15803d"
          strokeWidth="4"
          fill="none" />

        <path
          d="M100,180 Q100,140 120,100"
          stroke="#15803d"
          strokeWidth="4"
          fill="none" />

        <path
          d="M100,180 Q100,130 100,90"
          stroke="#15803d"
          strokeWidth="4"
          fill="none" />


        {/* Leaves */}
        <path d="M100,150 Q80,140 70,160 Q90,170 100,150" fill="#22c55e" />
        <path d="M100,150 Q120,140 130,160 Q110,170 100,150" fill="#22c55e" />

        {/* Wrapper/Ribbon */}
        <path
          d="M80,140 L120,140 L110,190 L90,190 Z"
          fill="#fbcfe8"
          stroke="#f472b6"
          strokeWidth="2" />

        <path
          d="M80,140 Q100,150 120,140"
          fill="none"
          stroke="#db2777"
          strokeWidth="3" />


        {/* Flowers Group */}
        <g>
          {/* Left Flower */}
          <motion.g
            custom={1}
            variants={flowerVariants}
            initial="hidden"
            animate="visible">

            <circle cx="80" cy="90" r="20" fill="#db2777" />
            <circle cx="80" cy="90" r="15" fill="#ec4899" />
            <circle cx="80" cy="90" r="10" fill="#f472b6" />
          </motion.g>

          {/* Right Flower */}
          <motion.g
            custom={2}
            variants={flowerVariants}
            initial="hidden"
            animate="visible">

            <circle cx="120" cy="90" r="20" fill="#be185d" />
            <circle cx="120" cy="90" r="15" fill="#db2777" />
            <circle cx="120" cy="90" r="10" fill="#ec4899" />
          </motion.g>

          {/* Top Flower */}
          <motion.g
            custom={3}
            variants={flowerVariants}
            initial="hidden"
            animate="visible">

            <circle cx="100" cy="70" r="22" fill="#ec4899" />
            <circle cx="100" cy="70" r="16" fill="#f472b6" />
            <circle cx="100" cy="70" r="10" fill="#fbcfe8" />
          </motion.g>
        </g>
      </svg>
    </div>);

}