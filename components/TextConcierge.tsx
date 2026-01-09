
import React, { useState, useRef, useEffect } from 'react';
import { Send, X, MessageSquare, Sparkles, Loader2, ArrowRight, ExternalLink, Cpu, Zap } from 'lucide-react';
import { askConcierge } from '../services/gemini';

export const TextConcierge: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [history, setHistory] = useState<{role: 'user' | 'ai', text: string, sources?: any[]}[]>([]);
  const [loading, setLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
  }, [history]);

  const handleSend = async (e?: React.FormEvent) => {
    e?.preventDefault();
    if (!query.trim() || loading) return;

    const userMsg = query;
    setQuery('');
    setHistory(prev => [...prev, { role: 'user', text: userMsg }]);
    setLoading(true);

    const res = await askConcierge(userMsg);
    setHistory(prev => [...prev, { role: 'ai', text: res.text, sources: res.sources }]);
    setLoading(false);
  };

  return (
    <div className="fixed bottom-10 right-36 z-[65]">
      {isOpen ? (
        <div className="glass w-[420px] h-[650px] rounded-[4rem] shadow-6xl border-white/20 overflow-hidden flex flex-col animate-in fade-in slide-in-from-bottom-12 duration-700">
          <div className="bg-indigo-600 p-10 text-white flex items-center justify-between shadow-2xl relative">
            <div className="scanner-line"></div>
            <div className="flex items-center space-x-5 relative z-10">
              <div className="w-12 h-12 bg-white/20 rounded-2xl flex items-center justify-center backdrop-blur-md animate-pulse">
                 <Cpu size={24} />
              </div>
              <div>
                <span className="font-black uppercase tracking-[0.4em] text-[10px] opacity-70 block">Neural Assistant</span>
                <span className="font-black text-2xl tracking-tighter">AI Concierge</span>
              </div>
            </div>
            <button onClick={() => setIsOpen(false)} className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-white/20 transition-all">
              <X size={20} />
            </button>
          </div>

          <div ref={scrollRef} className="flex-grow p-10 overflow-y-auto space-y-8 custom-scrollbar bg-slate-50/50 dark:bg-slate-900/50">
            {history.length === 0 && (
              <div className="h-full flex flex-col items-center justify-center text-center p-12 space-y-8">
                <div className="w-24 h-24 bg-indigo-50 dark:bg-indigo-900/20 rounded-[2.5rem] flex items-center justify-center text-indigo-500 shadow-inner">
                   <MessageSquare size={48} />
                </div>
                <div className="space-y-4">
                  <p className="text-gray-900 dark:text-white font-black text-xl leading-tight">සංචාරක ගැටලු සඳහා මගෙන් විමසන්න.</p>
                  <p className="text-gray-400 font-bold text-sm tracking-wide">I am synchronized with the heritage grid. How can I assist your descent today?</p>
                </div>
                <div className="flex flex-wrap justify-center gap-3">
                   {["Ella Wi-Fi", "Sigiriya Safety", "Galle Luxury"].map(t => (
                     <button key={t} onClick={() => setQuery(t)} className="px-5 py-2.5 bg-white dark:bg-slate-800 border border-gray-100 dark:border-white/5 rounded-xl text-[10px] font-black uppercase tracking-widest text-indigo-500 hover:bg-indigo-600 hover:text-white transition-all shadow-sm">
                        {t}
                     </button>
                   ))}
                </div>
              </div>
            )}
            {history.map((msg, i) => (
              <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'} animate-in fade-in slide-in-from-bottom-4`}>
                <div className={`max-w-[88%] p-8 rounded-[2.5rem] text-sm shadow-xl ${
                  msg.role === 'user' ? 'bg-indigo-600 text-white rounded-tr-none' : 'bg-white dark:bg-slate-800 text-gray-700 dark:text-gray-200 border border-gray-100 dark:border-white/5 rounded-tl-none'
                }`}>
                  <p className="font-medium whitespace-pre-line si-text leading-relaxed text-[15px]">{msg.text}</p>
                  {msg.sources && msg.sources.length > 0 && (
                    <div className="mt-8 pt-6 border-t border-gray-100 dark:border-white/5 space-y-3">
                      <p className="text-[9px] font-black uppercase tracking-widest text-indigo-500 flex items-center">
                         <Zap size={10} className="mr-2" /> Verified Sources:
                      </p>
                      {msg.sources.map((s, idx) => (
                        s.web && <a key={idx} href={s.web.uri} target="_blank" className="flex items-center text-[10px] text-gray-400 hover:text-indigo-600 transition-colors truncate"><ExternalLink size={12} className="mr-2 shrink-0" /> {s.web.title}</a>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            ))}
            {loading && (
              <div className="flex justify-start">
                <div className="bg-white dark:bg-slate-800 p-8 rounded-[2.5rem] shadow-xl flex items-center space-x-5 border border-gray-50 dark:border-white/5">
                  <div className="flex space-x-1.5">
                    <div className="w-2.5 h-2.5 bg-indigo-600 rounded-full animate-bounce"></div>
                    <div className="w-2.5 h-2.5 bg-indigo-600 rounded-full animate-bounce delay-150"></div>
                    <div className="w-2.5 h-2.5 bg-indigo-600 rounded-full animate-bounce delay-300"></div>
                  </div>
                  <span className="text-[11px] font-black text-gray-400 uppercase tracking-[0.3em]">Processing Logic...</span>
                </div>
              </div>
            )}
          </div>

          <form onSubmit={handleSend} className="p-8 bg-white dark:bg-slate-900 border-t border-gray-100 dark:border-white/5 flex items-center space-x-5">
            <input 
              type="text" 
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Query the Grid..."
              className="flex-grow bg-gray-50 dark:bg-slate-800 border-none rounded-3xl px-8 py-6 text-base font-bold focus:ring-[15px] focus:ring-indigo-500/5 outline-none si-text dark:text-white transition-all placeholder-gray-300"
            />
            <button type="submit" className="w-16 h-16 bg-indigo-600 text-white rounded-3xl shadow-2xl shadow-indigo-600/30 hover:bg-sky-500 hover:scale-110 active:scale-95 transition-all flex items-center justify-center shrink-0">
              <Send size={24} />
            </button>
          </form>
        </div>
      ) : (
        <button 
          onClick={() => setIsOpen(true)}
          className="w-24 h-24 bg-white dark:bg-slate-900 text-indigo-600 rounded-[2.5rem] shadow-6xl flex items-center justify-center border-4 border-white dark:border-slate-800 hover:scale-110 transition-all group relative overflow-hidden"
        >
          <div className="absolute inset-0 bg-indigo-600 opacity-0 group-hover:opacity-5 transition-opacity"></div>
          <MessageSquare size={32} className="group-hover:rotate-12 transition-transform" />
          <div className="absolute top-4 right-4 w-3 h-3 bg-indigo-600 rounded-full animate-ping"></div>
        </button>
      )}
    </div>
  );
};
