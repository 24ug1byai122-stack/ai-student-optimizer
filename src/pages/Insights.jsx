import React from 'react';
import { Card } from '../components/Card'; // <--- Curly braces represent Named Import
import { Lightbulb, ArrowRight } from 'lucide-react';

const Insights = () => {
  return (
    <div className="p-8 ml-64">
      <h1 className="text-3xl font-bold text-white mb-6">AI Insights</h1>
      
      <div className="grid gap-6">
        <Card className="border-l-4 border-primary">
          <div className="flex gap-4">
            <div className="bg-primary/20 p-3 rounded-lg h-fit text-primary">
              <Lightbulb size={24} />
            </div>
            <div>
              <h3 className="text-xl font-bold text-white mb-2">Optimization Suggestion</h3>
              <p className="text-gray-300 mb-4">
                You consistently score lower on quizzes taken after 8 PM. The AI suggests shifting your heavy logic subjects (Math, Physics) to the morning slot (9 AM - 11 AM).
              </p>
              <button className="text-primary flex items-center gap-2 font-bold hover:underline">
                Apply Change <ArrowRight size={16} />
              </button>
            </div>
          </div>
        </Card>

        <Card>
           <h3 className="text-lg font-bold text-white mb-3">Weekly Focus Analysis</h3>
           <p className="text-gray-400">You spent 40% of your time on Biology this week, but your exam is in History. We recommend balancing the schedule.</p>
        </Card>
      </div>
    </div>
  );
};

export default Insights;