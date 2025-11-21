import React, { useState } from 'react';
import { Card } from '../components/Card';
import { Button } from '../components/Button';
import FocusTimer from '../components/FocusTimer';
import HabitTracker from '../components/HabitTracker'; // Import Habits
import { Target, Clock, Zap, Bell, CalendarCheck } from 'lucide-react';

const Dashboard = () => {
  const [showTimer, setShowTimer] = useState(false);

  return (
    <div className="p-8 space-y-8 ml-64 min-h-screen dark:text-white text-gray-900">
      {/* Distraction Blocker / Focus Timer Overlay */}
      {showTimer && <FocusTimer onClose={() => setShowTimer(false)} />}

      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold">Dashboard</h1>
          <p className="text-gray-500 dark:text-gray-400">Overview of your productivity.</p>
        </div>
        <div className="flex gap-3">
           <Button variant="outline" className="flex items-center gap-2">
             <Bell size={18} /> <span className="bg-red-500 text-white text-[10px] px-1.5 rounded-full absolute top-8 right-44">3</span>
           </Button>
           <Button onClick={() => setShowTimer(true)} className="flex items-center gap-2 bg-accent hover:bg-accent/80 text-white">
             <Zap size={18} /> Focus Mode
           </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column: Stats & Schedule */}
        <div className="lg:col-span-2 space-y-8">
           {/* Stats Row */}
           <div className="grid grid-cols-3 gap-4">
              <Card className="p-5 flex items-center gap-4">
                 <div className="p-3 bg-primary/20 rounded-lg text-primary"><Target /></div>
                 <div><h3 className="font-bold text-2xl">1,250</h3><p className="text-xs text-gray-500">XP Points</p></div>
              </Card>
              <Card className="p-5 flex items-center gap-4">
                 <div className="p-3 bg-secondary/20 rounded-lg text-secondary"><Clock /></div>
                 <div><h3 className="font-bold text-2xl">4.5h</h3><p className="text-xs text-gray-500">Focus Time</p></div>
              </Card>
               <Card className="p-5 flex items-center gap-4 bg-gradient-to-br from-blue-600 to-blue-800 text-white">
                 <div><h3 className="font-bold text-lg">Calendar Sync</h3><p className="text-xs opacity-80">Google Cal Connected</p></div>
                 <CalendarCheck className="opacity-50" size={32} />
              </Card>
           </div>

           {/* Today's Schedule */}
           <div className="bg-card/50 backdrop-blur border border-white/10 rounded-2xl p-6">
              <h2 className="text-xl font-bold mb-4">Smart Schedule</h2>
              <div className="space-y-4">
                 {['09:00 AM - Deep Work (Physics)', '11:30 AM - AI Summary Review', '02:00 PM - Assignment Deadline'].map((task, i) => (
                    <div key={i} className="flex items-center justify-between p-3 bg-card hover:bg-primary/10 rounded-lg border border-white/5 cursor-pointer transition-colors">
                       <span>{task}</span>
                       <button className="text-xs border border-gray-500 px-2 py-1 rounded hover:bg-white hover:text-black transition-colors">Start</button>
                    </div>
                 ))}
              </div>
           </div>
        </div>

        {/* Right Column: Habits & Gamification */}
        <div className="space-y-6">
           <Card>
              <h2 className="text-xl font-bold mb-4">Habit Tracker</h2>
              <HabitTracker />
           </Card>

           <Card className="bg-gradient-to-br from-purple-900 to-slate-900 border-purple-500/30">
              <h2 className="text-lg font-bold text-white mb-2">AI Chat Tutor 🤖</h2>
              <p className="text-sm text-gray-300 mb-4">"I noticed you have a History essay. Want me to summarize your notes?"</p>
              <Button className="w-full bg-white text-purple-900 hover:bg-gray-200">Open Chat</Button>
           </Card>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;