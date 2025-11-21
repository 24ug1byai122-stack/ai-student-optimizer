import React from 'react';
import { Card } from '../components/Card';
import { Button } from '../components/Button';
import { Plus } from 'lucide-react';

const Tasks = () => {
  return (
    <div className="p-8 ml-64">
      <div className="flex justify-between mb-6">
        <h1 className="text-3xl font-bold text-white">Tasks & Exams</h1>
        <Button className="flex items-center gap-2"><Plus size={18} /> New Task</Button>
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Input Form */}
        <Card>
          <h3 className="text-lg font-bold mb-4">Add New Item</h3>
          <form className="space-y-4">
            <div>
                <label className="block text-gray-400 text-sm mb-1">Title</label>
                <input type="text" className="w-full bg-dark border border-gray-700 rounded-lg p-3 text-white focus:outline-none focus:border-primary transition-colors" placeholder="e.g. Math Final" />
            </div>
            <div className="grid grid-cols-2 gap-4">
                <div>
                    <label className="block text-gray-400 text-sm mb-1">Date</label>
                    <input type="date" className="w-full bg-dark border border-gray-700 rounded-lg p-3 text-white focus:outline-none focus:border-primary" />
                </div>
                <div>
                    <label className="block text-gray-400 text-sm mb-1">Priority</label>
                    <select className="w-full bg-dark border border-gray-700 rounded-lg p-3 text-white focus:outline-none focus:border-primary">
                        <option>High</option>
                        <option>Medium</option>
                        <option>Low</option>
                    </select>
                </div>
            </div>
            <Button className="w-full mt-4">Add to Schedule</Button>
          </form>
        </Card>

        {/* Task List */}
        <div className="space-y-3">
            {[1,2,3].map((i) => (
                <div key={i} className="bg-card border border-white/5 p-4 rounded-xl flex items-center justify-between hover:border-primary/50 transition-colors cursor-pointer">
                    <div>
                        <h4 className="font-bold text-white">Physics Chapter {i}</h4>
                        <p className="text-xs text-gray-500">Due Tomorrow • High Priority</p>
                    </div>
                    <div className="h-4 w-4 rounded border border-gray-500"></div>
                </div>
            ))}
        </div>
      </div>
    </div>
  );
};

export default Tasks;