import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Calculator as CalcIcon } from 'lucide-react';

export default function Calculator({ onCalculate }: { onCalculate: (expr: string) => void }) {
  const [expr, setExpr] = useState('');

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      onCalculate(expr);
    }
  };

  return (
    <motion.div 
      initial={{ scale: 0.9, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      className="bg-slate-800 p-8 rounded-3xl shadow-2xl border border-slate-700 max-w-md w-full relative overflow-hidden"
    >
      <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500"></div>
      
      <div className="flex items-center gap-3 mb-8 justify-center">
        <CalcIcon className="w-8 h-8 text-blue-400" />
        <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
          Siêu Trí Tuệ AI
        </h1>
      </div>
      
      <div className="space-y-4">
        <input
          type="text"
          value={expr}
          onChange={(e) => setExpr(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Nhập phép tính (VD: 2 + 2)"
          className="w-full bg-slate-900 border-2 border-slate-600 rounded-xl px-4 py-4 text-2xl text-center font-mono focus:border-blue-500 focus:outline-none transition-colors text-white"
          autoFocus
        />
        
        <button
          onClick={() => onCalculate(expr)}
          disabled={!expr.trim()}
          className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 text-white font-bold py-4 rounded-xl text-xl transition-all transform hover:scale-105 active:scale-95 disabled:opacity-50 disabled:hover:scale-100 shadow-lg"
        >
          = Tính Toán =
        </button>
      </div>
      
      <p className="text-slate-500 text-sm text-center mt-6 italic">
        "Sức mạnh tính toán vượt qua mọi giới hạn..."
      </p>
    </motion.div>
  );
}
