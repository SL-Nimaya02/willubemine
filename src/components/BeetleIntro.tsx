import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
interface BeetleIntroProps {
  onComplete: () => void;
}
export function BeetleIntro({ onComplete }: BeetleIntroProps) {
  const [showButton, setShowButton] = useState(false);
  const [doorOpen, setDoorOpen] = useState(false);
  useEffect(() => {
    // Sequence timing
    const doorTimer = setTimeout(() => setDoorOpen(true), 2000);
    const buttonTimer = setTimeout(() => setShowButton(true), 3500);
    return () => {
      clearTimeout(doorTimer);
      clearTimeout(buttonTimer);
    };
  }, []);
  return (
    <div className="flex flex-col items-center justify-center min-h-screen w-full p-4 relative overflow-hidden gap-6 md:gap-0">
      <motion.div
        initial={{
          x: '-100vw'
        }}
        animate={{
          x: 0
        }}
        transition={{
          type: 'spring',
          stiffness: 40,
          damping: 15,
          duration: 1.5
        }}
        className="relative w-[85vw] max-w-[500px] aspect-[1.6/1] flex-shrink-0">

        <svg viewBox="0 0 500 300" className="w-full h-full drop-shadow-2xl">
          {/* Shadow */}
          <ellipse
            cx="250"
            cy="280"
            rx="220"
            ry="20"
            fill="#000"
            opacity="0.2" />


          {/* Back Wheel (Left) */}
          <g transform="translate(110, 250)">
            <circle r="45" fill="#1f2937" />
            <circle r="30" fill="#374151" />
            <circle r="20" fill="#9ca3af" />
            <circle r="5" fill="#d1d5db" />
          </g>

          {/* Front Wheel (Right) */}
          <g transform="translate(390, 250)">
            <circle r="45" fill="#1f2937" />
            <circle r="30" fill="#374151" />
            <circle r="20" fill="#9ca3af" />
            <circle r="5" fill="#d1d5db" />
          </g>

          {/* Main Body Shape (Behind Door) */}
          <path
            d="M50,240 Q50,140 150,120 L350,120 Q450,140 450,240 L450,250 L50,250 Z"
            fill="#dc2626" />


          {/* Roof */}
          <path d="M130,120 Q160,40 250,40 Q340,40 370,120 Z" fill="#b91c1c" />

          {/* Windows (Static part) */}
          <path
            d="M150,120 Q170,60 250,60 L250,120 Z"
            fill="#dbeafe"
            opacity="0.6" />

          <path
            d="M260,120 L260,60 Q330,60 350,120 Z"
            fill="#dbeafe"
            opacity="0.6" />


          {/* The Door Group - Animates Open */}
          <motion.g
            initial={{
              rotateY: 0
            }}
            animate={{
              rotateY: doorOpen ? -60 : 0
            }}
            transition={{
              duration: 1,
              ease: 'easeInOut'
            }}
            style={{
              transformOrigin: '180px 120px'
            }} // Approximate hinge point
          >
            {/* Door Body */}
            <path
              d="M180,125 L320,125 Q330,180 320,240 L180,240 L180,125 Z"
              fill="#ef4444"
              stroke="#b91c1c"
              strokeWidth="2" />

            {/* Door Window */}
            <path
              d="M190,120 L310,120 Q315,90 300,70 L200,70 Q185,90 190,120 Z"
              fill="#dbeafe"
              opacity="0.7"
              stroke="#9ca3af"
              strokeWidth="2" />

            {/* Door Handle */}
            <rect x="280" y="160" width="30" height="8" rx="4" fill="#d1d5db" />

            {/* Interior View (Visible when open) */}
            {doorOpen &&
            <motion.rect
              initial={{
                opacity: 0
              }}
              animate={{
                opacity: 1
              }}
              x="185"
              y="130"
              width="130"
              height="100"
              fill="#7f1d1d"
              opacity="0.8" />

            }
          </motion.g>

          {/* Fenders (Front/Back) */}
          <path
            d="M40,240 Q40,180 110,180 Q180,180 180,240"
            fill="#b91c1c"
            opacity="0.9" />

          <path
            d="M320,240 Q320,180 390,180 Q460,180 460,240"
            fill="#b91c1c"
            opacity="0.9" />


          {/* Headlight */}
          <circle
            cx="430"
            cy="200"
            r="15"
            fill="#fef3c7"
            stroke="#d1d5db"
            strokeWidth="3" />


          {/* Taillight */}
          <circle
            cx="70"
            cy="200"
            r="15"
            fill="#991b1b"
            stroke="#d1d5db"
            strokeWidth="3" />


          {/* Bumper */}
          <path
            d="M30,250 L470,250"
            stroke="#d1d5db"
            strokeWidth="10"
            strokeLinecap="round" />

        </svg>

        {/* Bursting Hearts from Door */}
        <AnimatePresence>
          {doorOpen &&
          <div className="absolute top-[40%] left-[50%] w-0 h-0">
              {[...Array(8)].map((_, i) =>
            <motion.div
              key={i}
              initial={{
                scale: 0,
                opacity: 0,
                x: 0,
                y: 0
              }}
              animate={{
                scale: [0, 1.5, 1],
                opacity: [0, 1, 0],
                x: (Math.random() - 0.5) * 120,
                y: -Math.random() * 100 - 30,
                rotate: Math.random() * 360
              }}
              transition={{
                duration: 2,
                delay: i * 0.1,
                ease: 'easeOut'
              }}
              className="absolute text-2xl md:text-3xl">

                  ❤️
                </motion.div>
            )}
            </div>
          }
        </AnimatePresence>
      </motion.div>

      {/* Text & Button - Flow naturally below beetle instead of absolute positioning */}
      <AnimatePresence>
        {showButton &&
        <motion.div
          initial={{
            opacity: 0,
            y: 20
          }}
          animate={{
            opacity: 1,
            y: 0
          }}
          transition={{
            duration: 1
          }}
          className="flex flex-col items-center gap-6 z-20 md:absolute md:bottom-20">

            <h2 className="text-3xl md:text-5xl text-pink-600 font-script drop-shadow-sm text-center px-4">
              I have something for you...
            </h2>

            <motion.button
            onClick={onComplete}
            whileHover={{
              scale: 1.05
            }}
            whileTap={{
              scale: 0.95
            }}
            animate={{
              boxShadow: [
              '0px 0px 0px rgba(220, 38, 38, 0)',
              '0px 0px 20px rgba(220, 38, 38, 0.3)',
              '0px 0px 0px rgba(220, 38, 38, 0)']

            }}
            transition={{
              boxShadow: {
                repeat: Infinity,
                duration: 2
              }
            }}
            className="px-8 py-3 bg-red-500 text-white text-lg md:text-xl font-bold rounded-full shadow-lg hover:bg-red-600 transition-colors min-h-[48px]">

              Tap to continue 💕
            </motion.button>
          </motion.div>
        }
      </AnimatePresence>
    </div>);

}