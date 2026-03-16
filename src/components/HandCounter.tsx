import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { soundService } from '../services/soundService';

export default function HandCounter({ result, onDone }: { result: number, onDone: () => void }) {
  const [count, setCount] = useState(0);
  const target = Math.min(Math.abs(Math.round(result)), 100); // Max visual count is 100
  const isNegative = result < 0;

  useEffect(() => {
    if (count >= target) {
      const timer = setTimeout(onDone, 1500);
      return () => clearTimeout(timer);
    }

    // Speed up counting as it gets higher
    const speed = count < 10 ? 400 : count < 30 ? 200 : count < 60 ? 100 : 50;
    
    if (count > 0) {
      soundService.playPop();
    }
    
    const timer = setTimeout(() => {
      setCount(c => c + 1);
    }, speed);

    return () => clearTimeout(timer);
  }, [count, target, onDone]);

  // Determine what to show based on count
  const renderHands = () => {
    const items = [];
    const numHands = Math.max(1, Math.ceil(count / 5));
    
    for (let i = 0; i < numHands; i++) {
      // Every 4th item is a foot for extra comedy
      const isFoot = i > 0 && (i + 1) % 4 === 0;
      const emoji = isFoot ? '🦶' : (i % 2 === 0 ? '✋' : '🤚');
      
      items.push(
        <motion.span 
          key={`h${i}`} 
          className="text-5xl md:text-7xl"
          initial={{ scale: 0, opacity: 0, rotate: -20 }}
          animate={{ scale: 1, opacity: 1, rotate: 0 }}
          transition={{ type: 'spring', bounce: 0.5 }}
        >
          {emoji}
        </motion.span>
      );
    }
    
    return items;
  };

  return (
    <div className="flex flex-col items-center justify-center h-96 w-full relative">
      <div className="flex flex-wrap gap-2 md:gap-4 justify-center items-center mb-12 relative min-h-[8rem] w-full max-w-2xl px-4">
        {renderHands()}
      </div>
      
      <motion.div 
        key={count}
        initial={{ scale: 1.5, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="text-8xl md:text-9xl font-black text-white font-mono"
      >
        {isNegative ? '-' : ''}{count}
      </motion.div>
      
      {target >= 100 && count >= 50 && (
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-8 text-2xl md:text-3xl text-orange-400 font-bold"
        >
          "AI đang mượn thêm tay..."
        </motion.div>
      )}
    </div>
  );
}
