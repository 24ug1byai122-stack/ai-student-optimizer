import React from 'react';
import { Check, Flame } from 'lucide-react';
import { useAppContext } from '../context/AppContext';

const HabitTracker = () => {
  const { habits, setHabits } = useAppContext();

  const toggleHabit = (id) => {
    setHabits(habits.map(h => 
      h.id === id ? { ...h, completed: !h.completed, streak: !h.completed ? h.streak + 1 : h.streak - 1 } : h
    ));
  };

  return (
    <div className="space-y-3">
      {habits.map((habit) => (
        <div 
          key={habit.id} 
          onClick={() => toggleHabit(habit.id)}
          className={`flex items-center justify-between p-3 rounded-xl border transition-all cursor-pointer ${
            habit.completed 
              ? 'bg-green-500/10 border-green-500' 
              : 'bg-card border-white/5 hover:border-primary/50'
          }`}
        >
          <div className="flex items-center gap-3">
            <div className={`w-6 h-6 rounded-full border flex items-center justify-center ${
              habit.completed ? 'bg-green-500 border-green-500 text-white' : 'border-gray-500'
            }`}>
              {habit.completed && <Check size={14} />}
            </div>
            <span className={`font-medium ${habit.completed ? 'text-green-500 line-through' : 'dark:text-white text-gray-800'}`}>
              {habit.name}
            </span>
          </div>
          <div className="flex items-center gap-1 text-orange-500 text-xs font-bold">
            <Flame size={14} fill="currentColor" />
            {habit.streak}
          </div>
        </div>
      ))}
    </div>
  );
};

export default HabitTracker;