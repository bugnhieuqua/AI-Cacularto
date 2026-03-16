import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Brain, Database, Cpu, HelpCircle, Hand } from 'lucide-react';
import { soundService } from '../services/soundService';

const MESSAGES = [
  { text: "AI đang khởi động siêu trí tuệ...", icon: Brain, color: "text-blue-400" },
  { text: "AI đang tải dữ liệu từ vũ trụ...", icon: Database, color: "text-purple-400" },
  { text: "AI đang kết nối siêu máy tính...", icon: Cpu, color: "text-green-400" },
  { text: "...", icon: null, color: "text-slate-400", pause: true },
  { text: "AI quên công thức toán rồi...", icon: HelpCircle, color: "text-yellow-400" },
  { text: "AI bắt đầu đếm bằng tay...", icon: Hand, color: "text-orange-400" },
];

export default function AIThinking({ onDone }: { onDone: () => void }) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    soundService.startThinking();
    return () => soundService.stopThinking();
  }, []);

  useEffect(() => {
    if (index >= MESSAGES.length) {
      const timer = setTimeout(onDone, 500);
      return () => clearTimeout(timer);
    }

    const currentMsg = MESSAGES[index];
    const delay = currentMsg.pause ? 1000 : 1500;

    const timer = setTimeout(() => {
      setIndex(i => i + 1);
    }, delay);

    return () => clearTimeout(timer);
  }, [index, onDone]);

  if (index >= MESSAGES.length) return null;

  const msg = MESSAGES[index];
  const Icon = msg.icon;

  return (
    <div className="flex flex-col items-center justify-center h-64 w-full max-w-lg">
      <AnimatePresence mode="wait">
        <motion.div
          key={index}
          initial={{ opacity: 0, y: 20, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -20, scale: 0.9 }}
          transition={{ duration: 0.3 }}
          className="flex flex-col items-center gap-6"
        >
          {Icon && (
            <motion.div
              animate={{ rotate: [0, 10, -10, 0], scale: [1, 1.1, 1] }}
              transition={{ repeat: Infinity, duration: 2 }}
            >
              <Icon className={`w-24 h-24 ${msg.color}`} />
            </motion.div>
          )}
          <h2 className={`text-2xl md:text-3xl font-bold text-center ${msg.color}`}>
            {msg.text}
          </h2>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
