
import React, { useState } from 'react';
import { MessageSquare, Star, Send, User, MapPin, CheckCircle, Sparkles, AlertTriangle } from 'lucide-react';
import { Feedback } from '../types';
import { AdUnit } from '../components/AdUnit';

const INITIAL_FEEDBACK: Feedback[] = [
  {
    id: 'f1',
    name: 'Dilshan Perera',
    location: 'Colombo, Sri Lanka',
    rating: 5,
    comment: 'The Ella guide was incredible! Found spots I never knew existed even after living here for years.',
    date: 'Oct 12, 2024'
  }
];

export const VisitorVoices: React.FC = () => {
  const [feedbacks, setFeedbacks] = useState<Feedback[]>(INITIAL_FEEDBACK);
  const [formData, setFormData] = useState({
    name: '',
    location: '',
    rating: 5,
    comment: '',
    website: '' // Honeypot field (hidden from humans)
  });
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const sanitize = (str: string) => str.replace(/[<>]/g, "").substring(0, 500);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    // Security check: Honeypot logic
    if (formData.website !== '') {
      console.warn("Spam bot detected.");
      return; 
    }

    if (!formData.name.trim() || !formData.comment.trim()) {
      setError("Please fill in all required fields.");
      return;
    }

    const newFeedback: Feedback = {
      id: Date.now().toString(),
      name: sanitize(formData.name),
      location: sanitize(formData.location) || 'Verified Traveler',
      rating: formData.rating,
      comment: sanitize(formData.comment),
      date: 'Just Now'
    };

    setFeedbacks([newFeedback, ...feedbacks]);
    setSubmitted(true);
    setFormData({ name: '', location: '', rating: 5, comment: '', website: '' });
    
    setTimeout(() => setSubmitted(false), 5000);
  };

  return (
    <div className="bg-gray-50 min-h-screen py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <header className="text-center mb-16">
          <div className="inline-flex items-center space-x-2 px-4 py-1.5 bg-amber-50 text-amber-600 rounded-full text-xs font-bold uppercase tracking-widest mb-6 border border-amber-100">
            <Sparkles size={14} />
            <span>Community Feedback</span>
          </div>
          <h1 className="text-5xl md:text-7xl font-bold text-gray-900 mb-6 tracking-tight">Visitor Voices</h1>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          <div className="lg:col-span-1">
            <div className="bg-white p-8 rounded-[2.5rem] shadow-xl border border-gray-100 sticky top-24">
              <h2 className="text-2xl font-bold text-gray-900 mb-8 flex items-center">
                <MessageSquare className="text-sky-500 mr-3" />
                Share Your Voice
              </h2>

              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Honeypot Field - Hidden */}
                <div className="hidden">
                  <input 
                    type="text" 
                    value={formData.website} 
                    onChange={(e) => setFormData({...formData, website: e.target.value})} 
                  />
                </div>

                <div>
                  <label className="block text-xs font-black text-gray-400 uppercase tracking-widest mb-2">Full Name</label>
                  <input 
                    type="text" 
                    required
                    maxLength={50}
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                    placeholder="Enter your name"
                    className="w-full p-4 bg-gray-50 border border-gray-100 rounded-2xl focus:ring-4 focus:ring-sky-500/10 outline-none font-medium transition-all"
                  />
                </div>

                <div>
                  <label className="block text-xs font-black text-gray-400 uppercase tracking-widest mb-2">Your Location</label>
                  <input 
                    type="text"
                    maxLength={50}
                    value={formData.location}
                    onChange={(e) => setFormData({...formData, location: e.target.value})}
                    placeholder="e.g. Kandy, Sri Lanka"
                    className="w-full p-4 bg-gray-50 border border-gray-100 rounded-2xl focus:ring-4 focus:ring-sky-500/10 outline-none font-medium transition-all"
                  />
                </div>

                <div>
                  <label className="block text-xs font-black text-gray-400 uppercase tracking-widest mb-3">Rating</label>
                  <div className="flex space-x-2">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        key={star}
                        type="button"
                        onClick={() => setFormData({...formData, rating: star})}
                        className={`p-2 rounded-lg transition-all ${formData.rating >= star ? 'text-amber-500' : 'text-gray-200'}`}
                      >
                        <Star size={24} fill={formData.rating >= star ? 'currentColor' : 'none'} />
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-black text-gray-400 uppercase tracking-widest mb-2">Message</label>
                  <textarea 
                    required
                    rows={4}
                    maxLength={500}
                    value={formData.comment}
                    onChange={(e) => setFormData({...formData, comment: e.target.value})}
                    placeholder="Tell us about your trip..."
                    className="w-full p-4 bg-gray-50 border border-gray-100 rounded-2xl focus:ring-4 focus:ring-sky-500/10 outline-none font-medium transition-all"
                  ></textarea>
                </div>

                <button 
                  type="submit"
                  className="w-full py-5 bg-sky-500 hover:bg-sky-600 text-white rounded-2xl font-bold flex items-center justify-center space-x-3 shadow-lg shadow-sky-500/20 active:scale-95 transition-all"
                >
                  <Send size={18} />
                  <span>Post Feedback</span>
                </button>

                {error && (
                  <div className="p-4 bg-rose-50 text-rose-600 rounded-xl border border-rose-100 flex items-center space-x-3">
                    <AlertTriangle size={18} />
                    <span className="text-sm font-bold">{error}</span>
                  </div>
                )}

                {submitted && (
                  <div className="p-4 bg-emerald-50 text-emerald-600 rounded-xl border border-emerald-100 flex items-center space-x-3">
                    <CheckCircle size={18} />
                    <span className="text-sm font-bold">Successfully posted!</span>
                  </div>
                )}
              </form>
            </div>
          </div>

          <div className="lg:col-span-2">
            <AdUnit type="Leaderboard" className="mb-12" />
            <div className="space-y-8">
              {feedbacks.map((fb) => (
                <div key={fb.id} className="bg-white p-8 rounded-[2.5rem] border border-gray-100 shadow-sm">
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-6">
                    <div className="flex items-center space-x-4">
                      <div className="w-16 h-16 rounded-2xl flex items-center justify-center bg-gray-100 text-gray-400">
                        <User size={32} />
                      </div>
                      <div>
                        <h3 className="text-lg font-bold text-gray-900">{fb.name}</h3>
                        <div className="flex items-center text-gray-400 text-xs font-bold uppercase tracking-widest mt-1">
                          <MapPin size={12} className="mr-1 text-sky-500" />
                          {fb.location}
                        </div>
                      </div>
                    </div>
                    <div className="flex flex-col items-end">
                      <div className="flex space-x-1 mb-1">
                        {[1, 2, 3, 4, 5].map((s) => (
                          <Star key={s} size={14} className={fb.rating >= s ? 'text-amber-500 fill-amber-500' : 'text-gray-200'} />
                        ))}
                      </div>
                      <span className="text-[10px] font-bold text-gray-300 uppercase tracking-widest">{fb.date}</span>
                    </div>
                  </div>
                  <p className="text-gray-600 text-lg leading-relaxed italic">"{fb.comment}"</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
