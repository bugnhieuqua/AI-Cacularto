import React, { useState } from 'react';
import Calculator from './components/Calculator';
import AIThinking from './components/AIThinking';
import HandCounter from './components/HandCounter';
import ChaosMode from './components/ChaosMode';
import ResultDisplay from './components/ResultDisplay';
import MemeOverlay from './components/MemeOverlay';
import { soundService } from './services/soundService';

type AppState = 'IDLE' | 'THINKING' | 'COUNTING' | 'CHAOS' | 'SUPER_CHAOS' | 'RESULT' | 'ERROR';

export default function App() {
  const [appState, setAppState] = useState<AppState>('IDLE');
  const [expression, setExpression] = useState('');
  const [result, setResult] = useState<number | null>(null);
  const [errorMsg, setErrorMsg] = useState('');

  const handleCalculate = (expr: string) => {
    soundService.playClick();
    try {
      // Simple safe-ish eval for math
      const sanitized = expr.replace(/[^-()\d/*+.]/g, '');
      if (!sanitized) throw new Error('Invalid expression');
      // eslint-disable-next-line no-new-func
      const res = new Function(`return ${sanitized}`)();
      if (typeof res !== 'number' || isNaN(res) || !isFinite(res)) throw new Error('Invalid result');
      
      setExpression(expr);
      setResult(res);
      setAppState('THINKING');
    } catch (e) {
      soundService.playError();
      setErrorMsg('AI không hiểu ngôn ngữ ngoài hành tinh này 👽');
      setAppState('ERROR');
    }
  };

  const handleThinkingDone = () => {
    if (result === null) return;
    const absRes = Math.abs(result);
    if (absRes > 1000) {
      setAppState('SUPER_CHAOS');
    } else if (absRes > 500) {
      setAppState('CHAOS');
    } else {
      setAppState('COUNTING');
    }
  };

  const handleCountingDone = () => {
    setAppState('RESULT');
  };

  const reset = () => {
    soundService.playClick();
    setAppState('IDLE');
    setExpression('');
    setResult(null);
    setErrorMsg('');
  };

  return (
    <div className="min-h-screen bg-slate-900 text-white font-sans overflow-hidden flex flex-col items-center justify-center p-4 relative">
      {/* Background decoration */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-blue-900/20 blur-[100px]"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full bg-purple-900/20 blur-[100px]"></div>
      </div>

      <div className="z-10 w-full flex justify-center items-center">
        {appState === 'IDLE' && <Calculator onCalculate={handleCalculate} />}
        
        {appState === 'ERROR' && (
          <div className="text-center space-y-8 bg-slate-800 p-10 rounded-3xl border border-red-500/30">
            <div className="text-6xl mb-4">😵‍💫</div>
            <div className="text-2xl text-red-400 font-bold">{errorMsg}</div>
            <button onClick={reset} className="px-8 py-3 bg-blue-600 rounded-xl hover:bg-blue-500 transition font-bold text-lg">
              Thử lại
            </button>
          </div>
        )}
        
        {appState === 'THINKING' && <AIThinking onDone={handleThinkingDone} />}
        
        {appState === 'COUNTING' && result !== null && <HandCounter result={result} onDone={handleCountingDone} />}
        
        {appState === 'CHAOS' && result !== null && <ChaosMode result={result} type="CHAOS" onDone={handleCountingDone} />}
        
        {appState === 'SUPER_CHAOS' && result !== null && <ChaosMode result={result} type="SUPER_CHAOS" onDone={handleCountingDone} />}
        
        {appState === 'RESULT' && result !== null && <ResultDisplay expression={expression} result={result} onReset={reset} />}
      </div>
      
      {(appState === 'COUNTING' || appState === 'CHAOS' || appState === 'SUPER_CHAOS') && <MemeOverlay />}
    </div>
  );
}
