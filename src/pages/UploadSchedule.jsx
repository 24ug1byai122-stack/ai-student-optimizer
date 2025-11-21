import React, { useState } from 'react';
import { Card } from '../components/Card';
import { UploadCloud, FileText, CheckCircle, Loader2, BrainCircuit } from 'lucide-react';

const UploadSchedule = () => {
  const [file, setFile] = useState(null);
  const [analyzing, setAnalyzing] = useState(false);
  const [result, setResult] = useState(null);

  const handleFileChange = (e) => {
    setFile(e.target.files[0]);
    setResult(null);
  };

  const handleAnalyze = () => {
    if (!file) return;
    setAnalyzing(true);
    
    // Simulate AI Processing delay
    setTimeout(() => {
      setAnalyzing(false);
      setResult([
        { title: 'Math Final', date: '2025-11-25', type: 'Exam' },
        { title: 'Physics Lab', date: '2025-11-28', type: 'Assignment' },
      ]);
    }, 2500);
  };

  return (
    <div className="p-8 ml-64 min-h-screen dark:text-white text-gray-800">
      <h1 className="text-3xl font-bold mb-2">AI Schedule Extractor 📸</h1>
      <p className="text-gray-500 dark:text-gray-400 mb-8">Upload a photo of your timetable or exam date sheet. Our AI will digitize it.</p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Upload Area */}
        <Card className="border-2 border-dashed border-gray-600 dark:border-white/20 flex flex-col items-center justify-center p-10 hover:bg-gray-50 dark:hover:bg-white/5 transition-colors cursor-pointer relative">
          <input type="file" onChange={handleFileChange} className="absolute inset-0 opacity-0 cursor-pointer" />
          <UploadCloud size={64} className="text-primary mb-4" />
          <p className="font-bold text-lg">{file ? file.name : "Drag & Drop or Click to Upload"}</p>
          <p className="text-sm text-gray-500">Supports JPG, PNG, PDF</p>
        </Card>

        {/* Analysis Result */}
        <div className="space-y-4">
          {file && !result && (
            <button 
              onClick={handleAnalyze}
              disabled={analyzing}
              className="w-full bg-gradient-to-r from-primary to-secondary text-white font-bold py-4 rounded-xl flex items-center justify-center gap-3 shadow-lg hover:opacity-90 transition-all"
            >
              {analyzing ? <Loader2 className="animate-spin" /> : <BrainCircuit />}
              {analyzing ? "AI is Reading Image..." : "Analyze Schedule"}
            </button>
          )}

          {result && (
            <div className="animate-fade-in">
              <h3 className="font-bold text-green-500 mb-4 flex items-center gap-2"><CheckCircle /> Success! Found {result.length} items:</h3>
              <div className="space-y-3">
                {result.map((item, idx) => (
                  <Card key={idx} className="flex justify-between items-center p-4">
                    <div>
                      <h4 className="font-bold dark:text-white text-gray-900">{item.title}</h4>
                      <span className="text-xs bg-primary/20 text-primary px-2 py-1 rounded">{item.type}</span>
                    </div>
                    <span className="font-mono dark:text-gray-300">{item.date}</span>
                  </Card>
                ))}
              </div>
              <button className="w-full mt-4 border border-primary text-primary font-bold py-2 rounded-lg hover:bg-primary hover:text-white transition-colors">
                Add to Calendar
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default UploadSchedule;