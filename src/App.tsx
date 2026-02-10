import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { FloatingHearts } from './components/FloatingHearts';
import { ValentineQuestion } from './components/ValentineQuestion';
import { LoveLetter } from './components/LoveLetter';
import { BeetleIntro } from './components/BeetleIntro';
type GameState = 'intro' | 'question' | 'celebration';
export function App() {
  const [gameState, setGameState] = useState<GameState>('intro');
  const handleIntroComplete = () => {
    setGameState('question');
  };
  const handleYes = () => {
    setGameState('celebration');
  };
  return <main className="min-h-screen w-full relative overflow-hidden bg-gradient-to-br from-pink-100 via-pink-200 to-pink-300">
      <FloatingHearts />

      <AnimatePresence mode="wait">
        {gameState === 'intro' && <motion.div key="intro" initial={{
        opacity: 0
      }} animate={{
        opacity: 1
      }} exit={{
        opacity: 0,
        x: -100,
        filter: 'blur(5px)'
      }} transition={{
        duration: 0.8
      }} className="w-full h-full absolute inset-0">
            <BeetleIntro onComplete={handleIntroComplete} />
          </motion.div>}

        {gameState === 'question' && <motion.div key="question" initial={{
        opacity: 0,
        x: 100
      }} animate={{
        opacity: 1,
        x: 0
      }} exit={{
        opacity: 0,
        scale: 0.9,
        filter: 'blur(10px)'
      }} transition={{
        duration: 0.5
      }} className="w-full h-full absolute inset-0">
            <ValentineQuestion onYes={handleYes} />
          </motion.div>}

        {gameState === 'celebration' && <motion.div key="celebration" initial={{
        opacity: 0,
        scale: 1.1,
        filter: 'blur(10px)'
      }} animate={{
        opacity: 1,
        scale: 1,
        filter: 'blur(0px)'
      }} transition={{
        duration: 0.8
      }} className="w-full h-full absolute inset-0">
            <LoveLetter />
          </motion.div>}
      </AnimatePresence>
    </main>;
}