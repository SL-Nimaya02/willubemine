import React, { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { VWBeetle } from './VWBeetle';
interface ValentineQuestionProps {
  onYes: () => void;
}
export function ValentineQuestion({ onYes }: ValentineQuestionProps) {
  const [noBtnPosition, setNoBtnPosition] = useState({
    x: 0,
    y: 0
  });
  const [isHovered, setIsHovered] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const moveButton = () => {
    if (!containerRef.current) return;
    const containerRect = containerRef.current.getBoundingClientRect();
    const btnWidth = 100; // approx width
    const btnHeight = 50; // approx height
    const padding = 20; // Keep button away from edges
    // Calculate safe area within viewport relative to the container center
    // This ensures the button stays visible on screen
    const maxX = window.innerWidth - btnWidth - padding * 2;
    const maxY = window.innerHeight - btnHeight - padding * 2;
    // Random position within safe bounds
    // We calculate relative to the center of the screen/container
    const newX = Math.random() * maxX - window.innerWidth / 2 + btnWidth / 2;
    const newY = Math.random() * maxY - window.innerHeight / 2 + btnHeight / 2;
    setNoBtnPosition({
      x: newX,
      y: newY
    });
    setIsHovered(true);
  };
  return (
    <div
      ref={containerRef}
      className="relative z-10 flex flex-col items-center justify-center min-h-screen p-4 text-center overflow-hidden">

      {/* Driving Beetle */}
      <div className="absolute top-1/4 left-0 w-full pointer-events-none opacity-80">
        <VWBeetle className="w-32 h-20" animateDriving={true} />
      </div>

      <motion.div
        initial={{
          opacity: 0,
          y: 50
        }}
        animate={{
          opacity: 1,
          y: 0
        }}
        transition={{
          duration: 1
        }}
        className="bg-white/80 backdrop-blur-sm p-5 sm:p-8 rounded-3xl shadow-xl border-2 sm:border-4 border-pink-200 max-w-lg w-full">

        <h1 className="text-4xl sm:text-5xl md:text-7xl text-pink-600 mb-8 drop-shadow-sm font-script leading-tight">
          Will You Be My Valentine?
        </h1>

        <p className="text-xl text-pink-800 mb-6 sm:mb-12 font-medium">
          I have a question for you...
        </p>

        <div className="flex flex-col md:flex-row items-center justify-center gap-6 md:gap-12 min-h-[120px] sm:h-32 relative">
          <motion.button
            whileHover={{
              scale: 1.1
            }}
            whileTap={{
              scale: 0.95
            }}
            animate={{
              scale: [1, 1.05, 1],
              boxShadow: [
              '0px 0px 0px rgba(236, 72, 153, 0)',
              '0px 0px 20px rgba(236, 72, 153, 0.5)',
              '0px 0px 0px rgba(236, 72, 153, 0)']

            }}
            transition={{
              scale: {
                repeat: Infinity,
                duration: 1.5
              },
              boxShadow: {
                repeat: Infinity,
                duration: 1.5
              }
            }}
            onClick={onYes}
            className="px-12 py-4 bg-pink-500 text-white text-2xl font-bold rounded-full shadow-lg hover:bg-pink-600 transition-colors z-20">

            YES! 💖
          </motion.button>

          <motion.button
            animate={
            isHovered ?
            {
              x: noBtnPosition.x,
              y: noBtnPosition.y
            } :
            {}
            }
            transition={{
              type: 'spring',
              stiffness: 300,
              damping: 20
            }}
            onMouseEnter={moveButton}
            onTouchStart={moveButton}
            className="px-8 py-3 bg-gray-200 text-gray-600 text-lg font-semibold rounded-full shadow-md hover:bg-gray-300 absolute md:static"
            style={{
              position: isHovered ? 'absolute' : 'relative'
            }}>

            No 😢
          </motion.button>
        </div>
      </motion.div>
    </div>);

}