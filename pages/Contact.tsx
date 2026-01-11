
import React, { useState } from 'react';
import { Mail, MapPin, Send, CheckCircle, ShieldCheck, Headphones, Globe, Sparkles, Loader2, ArrowRight } from 'lucide-react';
import { AdUnit } from '../components/AdUnit';

export const Contact: React.FC = () => {
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });

  const handleForm = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    
    // Simulate operational transmission
    setTimeout(() => {
      setLoading(false);
      setSent(true);
      setFormData({ name: '', email: '', message: '' });
      setTimeout(() => setSent(false), 8000);
    }, 2000);
  };

  return (
    <div className="bg-white dark:bg-slate-950 min-h-screen py-40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <header className="text-center mb-32">
          <div className="inline-flex items-center space-x-3 px-8 py-3 bg-indigo-50 dark:bg-indigo-950 text-indigo-600 rounded-full text-[11px] font-black uppercase tracking-[0.5em] mb-12 shadow-sm border border-indigo-100 dark:border-indigo-900">
            <Headphones size={18} /> <span>24/7 Strategic Support</span>
          </div>
          <h1 className="text-6xl md:text-[8rem] font-black text-gray-900 dark:text-white tracking-tighter leading-none mb-12">
            Secure <span className="text-gradient">Link.</span>
          </h1>
          <p className="text-2xl text-gray-500 dark:text-slate-400 max-w-2xl mx-auto font-medium leading-relaxed">
            Establishing a direct communication channel with the WanderLuxe Intelligence Bureau.
          </p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-start">
          
          {/* Contact Details & Info */}
          <div className="space-y-12">
            <div className="bg-gray-950 p-12 rounded-[4rem] text-white relative overflow-hidden group shadow-5xl">
               <div className="absolute top-0 right-0 p-10 text-white/5 group-hover:scale-110 transition-transform duration-1000"><Globe size={180} /></div>
               <h3 className="text-3xl font-black mb-10 flex items-center relative z-10">
                 <ShieldCheck className="mr-4 text-emerald-400" /> Bureau HQ
               </h3>
               <div className="space-y-10 relative z-10">
                  <div className="flex items-start space-x-6">
                    <div className="p-4 bg-white/10 rounded-2xl text-indigo-400"><MapPin size={24} /></div>
                    <div>
                      <p className="text-[10px] font-black uppercase tracking-widest text-gray-500 mb-1">Global Base</p>
                      <p className="text-xl font-bold">Colombo Heritage District, Sri Lanka</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-6">
                    <div className="p-4 bg-white/10 rounded-2xl text-sky-400"><Mail size={24} /></div>
                    <div>
                      <p className="text-[10px] font-black uppercase tracking-widest text-gray-500 mb-1">Secure Inbox</p>
                      <p className="text-xl font-bold">intelligence@wanderluxe.com</p>
                    </div>
                  </div>
               </div>
            </div>

            <div className="bg-indigo-600 p-12 rounded-[4rem] text-white shadow-3xl">
               <Sparkles className="text-sky-300 mb-6" size={40} />
               <h4 className="text-2xl font-black mb-4">Immediate Assistance?</h4>
               <p className="text-indigo-100 text-lg font-medium leading-relaxed mb-10">
                 For real-time travel emergencies or rapid itinerary recalibration, consult our Live AI Concierge directly.
               </p>
               <button onClick={() => window.dispatchEvent(new CustomEvent('toggle-search'))} className="w-full py-6 bg-white text-indigo-600 rounded-3xl font-black uppercase tracking-widest text-xs flex items-center justify-center space-x-4 hover:bg-sky-50 transition-all">
                  <span>Open Intelligence Grid</span>
                  <ArrowRight size={16} />
               </button>
            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-white dark:bg-slate-900 p-12 md:p-20 rounded-[5rem] shadow-5xl border border-gray-100 dark:border-slate-800">
            {sent ? (
              <div className="text-center py-24 animate-in zoom-in duration-700">
                <div className="w-24 h-24 bg-emerald-500 rounded-full flex items-center justify-center text-white mx-auto mb-10 shadow-3xl">
                  <CheckCircle size={48} className="animate-bounce" />
                </div>
                <h3 className="text-4xl font-black text-gray-900 dark:text-white mb-6">Transmission Successful.</h3>
                <p className="text-gray-500 dark:text-gray-400 text-xl font-medium leading-relaxed">
                  The Bureau has received your brief. A response will be dispatched to your coordinates within 24 hours.
                </p>
                <button onClick={() => setSent(false)} className="mt-12 text-indigo-600 font-black uppercase tracking-widest text-[11px] hover:scale-105 transition-transform">Send Another Brief</button>
              </div>
            ) : (
              <form onSubmit={handleForm} className="space-y-8">
                <div className="space-y-4">
                  <label className="text-[10px] font-black uppercase tracking-widest text-gray-400 ml-4">Full Identity</label>
                  <input 
                    type="text" 
                    required 
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                    placeholder="Enter your name" 
                    className="w-full p-8 bg-gray-50 dark:bg-slate-800 border-none rounded-3xl font-black text-xl focus:ring-4 focus:ring-indigo-500/10 transition-all placeholder-gray-300 dark:text-white" 
                  />
                </div>

                <div className="space-y-4">
                  <label className="text-[10px] font-black uppercase tracking-widest text-gray-400 ml-4">Secure Email Address</label>
                  <input 
                    type="email" 
                    required 
                    value={formData.email}
                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                    placeholder="you@agency.com" 
                    className="w-full p-8 bg-gray-50 dark:bg-slate-800 border-none rounded-3xl font-black text-xl focus:ring-4 focus:ring-indigo-500/10 transition-all placeholder-gray-300 dark:text-white" 
                  />
                </div>

                <div className="space-y-4">
                  <label className="text-[10px] font-black uppercase tracking-widest text-gray-400 ml-4">Operational Brief (Message)</label>
                  <textarea 
                    required 
                    rows={6} 
                    value={formData.message}
                    onChange={(e) => setFormData({...formData, message: e.target.value})}
                    placeholder="How can the Bureau assist your journey?" 
                    className="w-full p-10 bg-gray-50 dark:bg-slate-800 border-none rounded-[3.5rem] font-bold text-lg focus:ring-4 focus:ring-indigo-500/10 transition-all placeholder-gray-300 dark:text-white"
                  ></textarea>
                </div>

                <button 
                  disabled={loading}
                  className="w-full py-10 bg-gray-900 dark:bg-white dark:text-gray-900 text-white rounded-[3.5rem] font-black uppercase tracking-[0.3em] text-xs shadow-4xl hover:bg-indigo-600 hover:text-white transition-all flex items-center justify-center space-x-4 active:scale-95 disabled:opacity-50"
                >
                  {loading ? <Loader2 className="animate-spin" /> : <Send size={20} />}
                  <span>Transmit Intel</span>
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
      
      <div className="mt-40 max-w-7xl mx-auto px-4">
        <AdUnit type="Leaderboard" />
      </div>
    </div>
  );
};
