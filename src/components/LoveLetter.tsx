import React from 'react';
import { motion } from 'framer-motion';
import { VWBeetle } from './VWBeetle';
import { FlowerBunch } from './FlowerBunch';
export function LoveLetter() {
  return (
    <div className="relative z-10 flex flex-col items-center justify-center min-h-screen p-4 pb-8 sm:pb-20">
      <motion.div
        initial={{
          scale: 0
        }}
        animate={{
          scale: 1
        }}
        transition={{
          type: 'spring',
          bounce: 0.5,
          duration: 0.8
        }}
        className="text-center mb-4 sm:mb-8">

        <h1 className="text-4xl sm:text-5xl md:text-7xl text-pink-700 font-script mb-2 drop-shadow-md">
          Yay! You said YES! 💕
        </h1>
      </motion.div>

      <div className="grid md:grid-cols-2 gap-8 max-w-5xl w-full items-center">
        {/* Left Column: Letter */}
        <motion.div
          initial={{
            opacity: 0,
            x: -50,
            rotate: -2
          }}
          animate={{
            opacity: 1,
            x: 0,
            rotate: 0
          }}
          transition={{
            delay: 0.5,
            duration: 0.8
          }}
          className="bg-[#fff9f0] p-5 sm:p-8 md:p-12 rounded-lg shadow-2xl border border-pink-100 relative max-w-xl mx-auto transform hover:rotate-0 transition-transform duration-500"
          style={{
            backgroundImage: 'linear-gradient(#e1e1e1 1px, transparent 1px)',
            backgroundSize: '100% 1.75rem',
            lineHeight: '1.75rem'
          }}>

          {/* Paper Texture Effect */}
          <div className="absolute inset-0 bg-yellow-50 opacity-20 rounded-lg pointer-events-none"></div>

          <div className="font-handwriting text-gray-800 text-base sm:text-lg md:text-xl relative z-10">
            <p className="mb-6 sm:mb-8 font-bold text-pink-600">
              My Dearest Love,
            </p>

            <p className="mb-4 sm:mb-6">
              Every moment with you feels like a beautiful dream. You make my
              heart race like a little Beetle zooming down a sunny road. Your
              smile lights up my world, and your love makes everything magical.
            </p>

            <p className="mb-6 sm:mb-8">
              I love you so much, more than words could ever say. You are my
              forever Valentine. 💕
            </p>

            <div className="text-right mt-6 sm:mt-8">
              <p>With all my love,</p>
              <p className="font-bold text-pink-600 font-script text-2xl sm:text-3xl mt-2">
                Your Valentine 💋
              </p>
            </div>
          </div>

          {/* Decorative Stamp */}
          <div className="absolute top-2 right-2 sm:top-4 sm:right-4 w-12 h-16 sm:w-16 sm:h-20 border-4 border-pink-200 bg-pink-50 flex items-center justify-center rotate-12 shadow-sm opacity-80">
            <span className="text-xl sm:text-2xl">❤️</span>
          </div>
        </motion.div>

        {/* Right Column: Visuals */}
        <div className="flex flex-row md:flex-col items-end md:items-center justify-center gap-4 sm:gap-8">
          <motion.div
            initial={{
              scale: 0
            }}
            animate={{
              scale: 1
            }}
            transition={{
              delay: 1.2,
              type: 'spring'
            }}
            className="w-32 h-32 sm:w-48 sm:h-48 md:w-64 md:h-64">

            <FlowerBunch />
          </motion.div>

          <motion.div
            initial={{
              x: 200,
              opacity: 0
            }}
            animate={{
              x: 0,
              opacity: 1
            }}
            transition={{
              delay: 1.8,
              duration: 1,
              type: 'spring'
            }}
            className="w-28 h-16 sm:w-40 sm:h-24 md:w-56 md:h-32">

            <VWBeetle />
            <motion.div
              className="flex justify-center -mt-4 space-x-2"
              initial={{
                opacity: 0
              }}
              animate={{
                opacity: 1
              }}
              transition={{
                delay: 2.5
              }}>

              {[1, 2, 3].map((i) =>
              <motion.span
                key={i}
                animate={{
                  y: -20,
                  opacity: 0
                }}
                transition={{
                  repeat: Infinity,
                  duration: 2,
                  delay: i * 0.5,
                  ease: 'easeOut'
                }}
                className="text-pink-500 text-lg sm:text-xl">

                  ❤️
                </motion.span>
              )}
            </motion.div>
          </motion.div>
        </div>
      </div>
    </div>);

}