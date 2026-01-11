
import React, { useState } from 'react';
import { Sparkles, ArrowRight, Loader2, Compass, MapPin, Zap, RefreshCw } from 'lucide-react';
import { GoogleGenAI } from "@google/genai";

const QUESTIONS = [
  {
    id: 1,
    text: "What describes your ideal morning?",
    options: [
      { id: 'a', text: "Hiking to catch the sunrise on a peak.", trait: "Adventure" },
      { id: 'b', text: "Slow coffee in a colonial-era fort.", trait: "Culture" },
      { id: 'c', text: "Listening to sea waves from a hammock.", trait: "Relaxation" }
    ]
  },
  {
    id: 2,
    text: "Your favorite travel vibe?",
    options: [
      { id: 'a', text: "Misty mountains and tea estates.", trait: "Hill Country" },
      { id: 'b', text: "Ancient ruins and sacred temples.", trait: "Heritage" },
      { id: 'c', text: "Vibrant beach parties and surfing.", trait: "Coastal" }
    ]
  },
  {
    id: 3,
    text: "Budget or Luxury?",
    options: [
      { id: 'a', text: "Backpacking and hostels.", trait: "Budget" },
      { id: 'b', text: "Boutique hotels and fine dining.", trait: "Luxury" },
      { id: 'c', text: "Mid-range comfortable stays.", trait: "Standard" }
    ]
  }
];

export const Quiz: React.FC = () => {
  const [currentStep, setCurrentStep] = useState(0);
  const [answers, setAnswers] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<string | null>(null);

  const handleAnswer = (trait: string) => {
    const newAnswers = [...answers, trait];
    setAnswers(newAnswers);
    if (currentStep < QUESTIONS.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      generateResult(newAnswers);
    }
  };

  const generateResult = async (finalAnswers: string[]) => {
    setLoading(true);
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const prompt = `Based on these travel traits: ${finalAnswers.join(", ")}, recommend exactly one perfect destination in Sri Lanka. Provide a catchy headline, 3 reasons why it fits them, and one "pro secret". Keep it professional and inspiring. DO NOT provide phone numbers.`;
      
      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: prompt,
      });
      setResult(response.text);
    } catch (e) {
      setResult("Unable to calculate your destiny right now. Try again.");
    }
    setLoading(false);
  };

  const resetQuiz = () => {
    setCurrentStep(0);
    setAnswers([]);
    setResult(null);
  };

  return (
    <div className="bg-transparent min-h-screen py-32 flex items-center justify-center">
      <div className="max-w-2xl w-full px-4">
        {!result && !loading && (
          <div className="glass p-12 md:p-16 rounded-[4rem] text-center shadow-4xl animate-in zoom-in duration-700">
            <div className="w-20 h-20 bg-indigo-600 rounded-3xl flex items-center justify-center text-white mx-auto mb-10 shadow-xl">
              <Sparkles size={40} />
            </div>
            <p className="text-[10px] font-black uppercase tracking-[0.5em] text-indigo-500 mb-6">Discovery Protocol</p>
            <h1 className="text-4xl md:text-5xl font-black text-gray-900 dark:text-white mb-12 tracking-tighter leading-none">
              Where do you <br/><span className="text-gradient">actually</span> belong?
            </h1>
            
            <div className="space-y-6 text-left">
              <p className="text-gray-400 font-bold mb-8 text-center italic">Question {currentStep + 1} of {QUESTIONS.length}</p>
              <h3 className="text-2xl font-black text-gray-800 dark:text-gray-200 mb-8">{QUESTIONS[currentStep].text}</h3>
              {QUESTIONS[currentStep].options.map(opt => (
                <button
                  key={opt.id}
                  onClick={() => handleAnswer(opt.trait)}
                  className="w-full p-6 bg-white dark:bg-slate-800 border-2 border-gray-100 dark:border-slate-700 rounded-3xl text-left font-bold text-gray-700 dark:text-gray-300 hover:border-indigo-500 hover:bg-indigo-50 dark:hover:bg-indigo-900/20 transition-all flex items-center justify-between group"
                >
                  <span>{opt.text}</span>
                  <ArrowRight size={20} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                </button>
              ))}
            </div>
          </div>
        )}

        {loading && (
          <div className="glass p-20 rounded-[4rem] text-center shadow-4xl animate-pulse">
            <Loader2 className="animate-spin text-indigo-600 mx-auto mb-8" size={64} />
            <h3 className="text-2xl font-black text-gray-900 dark:text-white uppercase tracking-widest">Consulting the Oracles...</h3>
            <p className="text-gray-400 font-medium mt-4">Analyzing your aura and the mists of Sigiriya.</p>
          </div>
        )}

        {result && (
          <div className="glass p-12 md:p-20 rounded-[4rem] shadow-4xl animate-in fade-in slide-in-from-bottom-10 duration-700">
            <div className="flex items-center space-x-4 mb-10">
               <div className="p-4 bg-emerald-500 text-white rounded-2xl shadow-lg"><Compass size={24} /></div>
               <h2 className="text-3xl font-black text-gray-900 dark:text-white tracking-tight">Your Destiny is Ready.</h2>
            </div>
            
            <div className="prose dark:prose-invert max-w-none text-gray-700 dark:text-gray-300 leading-relaxed font-medium mb-12 whitespace-pre-line text-lg">
              {result}
            </div>

            <div className="flex flex-col md:flex-row gap-4">
              <button 
                onClick={() => window.dispatchEvent(new CustomEvent('navigate', { detail: 'destinations' }))}
                className="flex-grow py-5 bg-indigo-600 text-white rounded-2xl font-black uppercase tracking-widest text-[10px] shadow-xl hover:bg-indigo-500 transition-all flex items-center justify-center space-x-3"
              >
                <MapPin size={16} />
                <span>Explore Destinations</span>
              </button>
              <button 
                onClick={resetQuiz}
                className="py-5 px-10 border-2 border-gray-100 dark:border-slate-800 text-gray-500 dark:text-gray-400 rounded-2xl font-black uppercase tracking-widest text-[10px] hover:bg-gray-50 transition-all flex items-center justify-center space-x-3"
              >
                <RefreshCw size={16} />
                <span>Retry Quiz</span>
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
