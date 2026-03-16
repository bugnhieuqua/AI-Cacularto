import React, { useEffect } from 'react';
import { motion } from 'motion/react';
import { RefreshCw } from 'lucide-react';
import { soundService } from '../services/soundService';

export default function ResultDisplay({ expression, result, onReset }: { expression: string, result: number, onReset: () => void }) {
  useEffect(() => {
    soundService.playTada();
  }, []);

  return (
    <motion.div 
      initial={{ scale: 0.8, opacity: 0, y: 50 }}
      animate={{ scale: 1, opacity: 1, y: 0 }}
      className="bg-slate-800 p-8 md:p-12 rounded-3xl shadow-2xl border-4 border-green-500 max-w-2xl w-full text-center relative overflow-hidden z-10"
    >
      <div className="absolute -top-10 -right-10 text-9xl opacity-10">🤖</div>
      <div className="absolute -bottom-10 -left-10 text-9xl opacity-10">✋</div>

      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="text-green-400 font-bold text-xl md:text-2xl mb-8 uppercase tracking-wider"
      >
        "Sau khi đếm bằng tay cực kỳ chính xác 🤖✋"
      </motion.div>

      <div className="bg-slate-900 p-6 md:p-10 rounded-2xl border-2 border-slate-700 mb-10 shadow-inner">
        <div className="text-slate-400 text-2xl md:text-3xl mb-4 font-mono">{expression} =</div>
        <motion.div 
          initial={{ scale: 0.5 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", bounce: 0.6, delay: 1 }}
          className="text-6xl md:text-8xl font-black text-white font-mono break-all"
        >
          {result}
        </motion.div>
      </div>

      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={onReset}
        className="inline-flex items-center gap-3 bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-500 hover:to-emerald-500 text-white px-8 py-4 rounded-xl font-bold text-xl transition-all shadow-lg border border-green-400"
      >
        <RefreshCw className="w-6 h-6" />
        Tính lại từ đầu
      </motion.button>
    </motion.div>
  );
}
