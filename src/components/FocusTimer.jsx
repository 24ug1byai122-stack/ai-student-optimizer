import React, { useState, useEffect } from 'react';
import { Play, Pause, RotateCcw, X } from 'lucide-react';
import { Card } from './Card';
import { Button } from './Button';

const FocusTimer = ({ onClose }) => {
  const [timeLeft, setTimeLeft] = useState(25 * 60); // 25 minutes
  const [isActive, setIsActive] = useState(false);
  const [mode, setMode] = useState('focus'); // 'focus' or 'break'

  useEffect(() => {
    let interval = null;
    if (isActive && timeLeft > 0) {
      interval = setInterval(() => setTimeLeft((t) => t - 1), 1000);
    } else if (timeLeft === 0) {
      setIsActive(false);
      // Optional: Play sound here
    }
    return () => clearInterval(interval);
  }, [isActive, timeLeft]);

  const toggleTimer = () => setIsActive(!isActive);
  const resetTimer = () => {
    setIsActive(false);
    setTimeLeft(mode === 'focus' ? 25 * 60 : 5 * 60);
  };

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-[100]">
      <Card className="w-96 text-center border-2 border-primary shadow-[0_0_50px_rgba(99,102,241,0.3)] relative">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold dark:text-white text-gray-900">
            {mode === 'focus' ? '🧠 Deep Focus' : '☕ Break Time'}
          </h2>
          <button onClick={onClose} className="text-gray-400 hover:text-red-500"><X /></button>
        </div>

        <div className="text-7xl font-mono font-bold dark:text-white text-gray-800 mb-8 tracking-widest">
          {formatTime(timeLeft)}
        </div>

        <div className="flex gap-4 justify-center mb-6">
          <Button onClick={toggleTimer} className="w-16 h-16 rounded-full flex items-center justify-center !p-0">
            {isActive ? <Pause size={28} /> : <Play size={28} className="ml-1" />}
          </Button>
          <Button variant="outline" onClick={resetTimer} className="w-16 h-16 rounded-full flex items-center justify-center !p-0">
            <RotateCcw size={24} />
          </Button>
        </div>

        <div className="flex gap-2 justify-center">
          <button 
            onClick={() => { setMode('focus'); setTimeLeft(25*60); setIsActive(false); }}
            className={`px-4 py-2 rounded-lg text-sm transition-colors ${mode === 'focus' ? 'bg-primary text-white' : 'text-gray-400 hover:bg-gray-100 dark:hover:bg-white/5'}`}
          >
            Focus (25m)
          </button>
          <button 
            onClick={() => { setMode('break'); setTimeLeft(5*60); setIsActive(false); }}
            className={`px-4 py-2 rounded-lg text-sm transition-colors ${mode === 'break' ? 'bg-green-500 text-white' : 'text-gray-400 hover:bg-gray-100 dark:hover:bg-white/5'}`}
          >
            Break (5m)
          </button>
        </div>
      </Card>
    </div>
  );
};

export default FocusTimer;