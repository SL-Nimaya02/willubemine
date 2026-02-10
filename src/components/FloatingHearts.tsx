import React, { useEffect, useState } from 'react';
interface Heart {
  id: number;
  left: string;
  animationDuration: string;
  delay: string;
  size: string;
  color: string;
}
export function FloatingHearts() {
  const [hearts, setHearts] = useState<Heart[]>([]);
  useEffect(() => {
    const colors = [
    'text-pink-300',
    'text-pink-400',
    'text-pink-500',
    'text-red-300'];

    // Reduced count for mobile performance (12 instead of 20)
    const newHearts = Array.from({
      length: 12
    }).map((_, i) => ({
      id: i,
      left: `${Math.random() * 100}%`,
      animationDuration: `${Math.random() * 10 + 10}s`,
      delay: `${Math.random() * 5}s`,
      // Slightly smaller max size for mobile
      size: `${Math.random() * 14 + 10}px`,
      color: colors[Math.floor(Math.random() * colors.length)]
    }));
    setHearts(newHearts);
  }, []);
  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      {hearts.map((heart) =>
      <div
        key={heart.id}
        className={`absolute bottom-0 ${heart.color} opacity-60 animate-float`}
        style={{
          left: heart.left,
          animationDuration: heart.animationDuration,
          animationDelay: heart.delay,
          fontSize: heart.size
        }}>

          ❤️
        </div>
      )}
    </div>);

}