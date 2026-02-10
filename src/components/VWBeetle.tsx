import React from 'react';
import { motion } from 'framer-motion';
interface VWBeetleProps {
  className?: string;
  animateDriving?: boolean;
}
export function VWBeetle({
  className = '',
  animateDriving = false
}: VWBeetleProps) {
  const variants = {
    driving: {
      x: [-200, window.innerWidth + 200],
      transition: {
        duration: 8,
        repeat: Infinity,
        ease: 'linear',
        delay: 1
      }
    },
    parked: {
      y: [0, -3, 0],
      transition: {
        duration: 2,
        repeat: Infinity,
        ease: 'easeInOut'
      }
    }
  };
  return (
    <motion.div
      className={`relative ${className}`}
      animate={animateDriving ? 'driving' : 'parked'}
      variants={variants}>

      <svg viewBox="0 0 200 120" className="w-full h-full drop-shadow-lg">
        {/* Wheels */}
        <circle cx="45" cy="100" r="18" fill="#333" />
        <circle cx="45" cy="100" r="10" fill="#ddd" />
        <circle cx="155" cy="100" r="18" fill="#333" />
        <circle cx="155" cy="100" r="10" fill="#ddd" />

        {/* Main Body */}
        <path
          d="M10,95 Q10,50 60,40 L140,40 Q190,50 190,95 L190,100 L10,100 Z"
          fill="#f472b6" />


        {/* Roof/Top */}
        <path d="M45,40 Q60,5 100,5 Q140,5 155,40 Z" fill="#ec4899" />

        {/* Windows */}
        <path d="M55,40 Q65,15 100,15 L100,40 Z" fill="#fce7f3" opacity="0.8" />
        <path
          d="M105,40 L105,15 Q135,15 145,40 Z"
          fill="#fce7f3"
          opacity="0.8" />


        {/* Headlights */}
        <circle cx="185" cy="80" r="6" fill="#fff" opacity="0.9" />
        <circle cx="15" cy="80" r="6" fill="#be185d" />

        {/* Bumper */}
        <path
          d="M5,95 L195,95"
          stroke="#ddd"
          strokeWidth="4"
          strokeLinecap="round" />


        {/* Door handle */}
        <rect x="95" y="60" width="10" height="3" rx="1.5" fill="#be185d" />
      </svg>

      {/* Exhaust hearts if driving */}
      {animateDriving &&
      <motion.div
        className="absolute -left-4 bottom-2 text-pink-500"
        animate={{
          opacity: [0, 1, 0],
          x: [-10, -30],
          y: [0, -20],
          scale: [0.5, 1]
        }}
        transition={{
          duration: 1.5,
          repeat: Infinity
        }}>

          ❤️
        </motion.div>
      }
    </motion.div>);

}