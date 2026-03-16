import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';

const MEMES = [
  "AI đang dùng 100% não...",
  "AI nghĩ toán hơi khó...",
  "AI đang đếm lại cho chắc...",
  "AI kiểm tra bằng chân...",
  "Đợi tí, AI đang mượn máy tính Casio...",
  "Toán học là một cú lừa...",
  "AI đang search Google...",
  "1 ngón, 2 ngón, 3 ngón...",
  "Sao số này to thế nhỉ?",
  "AI đang toát mồ hôi hột 💦"
];

export default function MemeOverlay() {
  const [currentMeme, setCurrentMeme] = useState<string | null>(null);

  useEffect(() => {
    const showRandomMeme = () => {
      if (Math.random() > 0.2) {
        const meme = MEMES[Math.floor(Math.random() * MEMES.length)];
        setCurrentMeme(meme);
        
        setTimeout(() => {
          setCurrentMeme(null);
        }, 2500);
      }
    };

    const interval = setInterval(showRandomMeme, 3500);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-50">
      <AnimatePresence>
        {currentMeme && (
          <motion.div
            initial={{ opacity: 0, scale: 0.5, x: (Math.random() - 0.5) * 300, y: (Math.random() - 0.5) * 300 }}
            animate={{ opacity: 1, scale: 1, y: 0, x: 0 }}
            exit={{ opacity: 0, scale: 1.5, y: -50 }}
            className="absolute top-1/3 left-1/2 -translate-x-1/2 bg-yellow-300 text-black font-black px-6 py-4 rounded-2xl shadow-2xl transform -rotate-6 text-xl md:text-2xl border-4 border-black"
          >
            {currentMeme}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
