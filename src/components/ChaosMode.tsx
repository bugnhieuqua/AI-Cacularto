import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { soundService } from '../services/soundService';

export default function ChaosMode({ result, type, onDone }: { result: number, type: 'CHAOS' | 'SUPER_CHAOS', onDone: () => void }) {
  const [phase, setPhase] = useState(0);

  useEffect(() => {
    soundService.startSiren();
    
    const timer1 = setTimeout(() => setPhase(1), 2000);
    const timer2 = setTimeout(() => setPhase(2), 4000);
    const timer3 = setTimeout(onDone, 6000);
    
    return () => {
      soundService.stopSiren();
      clearTimeout(timer1);
      clearTimeout(timer2);
      clearTimeout(timer3);
    };
  }, [onDone]);

  const isSuper = type === 'SUPER_CHAOS';
  
  const emojis = isSuper 
    ? ['🤯', '🔥', '💀', '🚨', '🆘', '📉', '💥', '😵‍💫', '🏃‍♂️', '💨']
    : ['✋', '🤚', '🦶', '🖐️', '🖖', '👋', '🙌', '👐'];

  const messages = isSuper
    ? [
        "AI gọi thêm bạn...",
        "AI cần thêm người để đếm...",
        "AI sắp bỏ nghề...",
        "HỆ THỐNG SỤP ĐỔ!!!"
      ]
    : [
        "AI quá tải!",
        "Quá nhiều số!",
        "Không đủ tay chân!!!",
        "Lỗi 404: Tay Not Found"
      ];

  return (
    <motion.div 
      className={`fixed inset-0 flex flex-col items-center justify-center overflow-hidden z-40 ${isSuper ? 'bg-red-950' : 'bg-orange-950'}`}
      animate={isSuper ? {
        rotate: [0, -2, 2, -1, 1, 0],
        scale: [1, 1.02, 0.98, 1.01, 1],
      } : {
        x: [-10, 10, -10, 10, 0],
        y: [-10, 10, -10, 10, 0],
      }}
      transition={{ repeat: Infinity, duration: 0.1 }}
    >
      {/* Flying Emojis */}
      {Array.from({ length: isSuper ? 150 : 80 }).map((_, i) => (
        <motion.div
          key={i}
          className="absolute text-5xl md:text-7xl"
          initial={{ 
            x: Math.random() * window.innerWidth, 
            y: Math.random() * window.innerHeight,
            scale: 0,
            opacity: 0
          }}
          animate={{ 
            x: (Math.random() - 0.5) * window.innerWidth * 2,
            y: (Math.random() - 0.5) * window.innerHeight * 2,
            scale: Math.random() * 2 + 0.5,
            opacity: [0, 1, 0],
            rotate: Math.random() * 720
          }}
          transition={{ 
            duration: Math.random() * 2 + 0.5, 
            repeat: Infinity,
            delay: Math.random() * 2
          }}
        >
          {emojis[Math.floor(Math.random() * emojis.length)]}
        </motion.div>
      ))}

      {/* Messages */}
      <div className="z-10 text-center space-y-8 bg-black/70 p-8 md:p-12 rounded-3xl backdrop-blur-md border-4 border-red-500 shadow-2xl">
        <motion.h1 
          className="text-5xl md:text-8xl font-black text-red-500 uppercase"
          animate={{ scale: [1, 1.1, 1], color: ['#ef4444', '#f97316', '#ef4444'] }}
          transition={{ repeat: Infinity, duration: 0.3 }}
        >
          {messages[phase % messages.length]}
        </motion.h1>
        
        <div className="text-3xl md:text-5xl font-mono text-white">
          Đang cố đếm tới: {result}
        </div>
      </div>
    </motion.div>
  );
}
