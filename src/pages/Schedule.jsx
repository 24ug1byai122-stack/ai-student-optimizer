import React from 'react';
import { Card } from '../components/Card';
import { Sparkles } from 'lucide-react';

const Schedule = () => {
  return (
    <div className="p-8 ml-64">
       <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold text-white">Your AI Routine</h1>
        <button className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg transition-colors">
          <Sparkles size={18} /> Regenerate Schedule
        </button>
      </div>

      <div className="relative border-l border-white/10 ml-4 space-y-8">
        {/* Timeline Items */}
        {[
          { time: '08:00 AM', title: 'Morning Review', desc: 'Quick revision of flashcards', status: 'done' },
          { time: '09:30 AM', title: 'Deep Work: Physics', desc: 'Chapter 4: Thermodynamics', status: 'current' },
          { time: '11:00 AM', title: 'Break & Hydration', desc: '15 min walk suggested by AI', status: 'upcoming' },
          { time: '12:00 PM', title: 'Math Assignment', desc: 'Complete exercises 1-10', status: 'upcoming' },
        ].map((item, index) => (
          <div key={index} className="relative pl-8">
            <div className={`absolute -left-[9px] top-1 w-4 h-4 rounded-full border-2 border-card ${
              item.status === 'done' ? 'bg-green-500' : 
              item.status === 'current' ? 'bg-primary animate-pulse' : 'bg-gray-600'
            }`}></div>
            <Card className={`p-4 ${item.status === 'current' ? 'border-primary/50 bg-primary/5' : ''}`}>
              <div className="flex justify-between mb-2">
                <span className="text-sm font-mono text-primary">{item.time}</span>
                {item.status === 'current' && <span className="text-xs text-white bg-primary px-2 py-0.5 rounded">Now</span>}
              </div>
              <h3 className="text-lg font-bold text-white">{item.title}</h3>
              <p className="text-gray-400 text-sm">{item.desc}</p>
            </Card>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Schedule;