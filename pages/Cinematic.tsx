
import React, { useState } from 'react';
import { Video, Loader2, Sparkles, Wand2, X, Download, Play, Info, ShieldCheck } from 'lucide-react';
import { generateTravelVideo } from '../services/gemini';
import { AdUnit } from '../components/AdUnit';

export const Cinematic: React.FC = () => {
  const [prompt, setPrompt] = useState('');
  const [videoUrl, setVideoUrl] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleGenerate = async () => {
    if (!prompt.trim()) return;
    
    // Check if key is selected for Veo models
    if (typeof window.aistudio !== 'undefined') {
        const hasKey = await window.aistudio.hasSelectedApiKey();
        if (!hasKey) {
            await window.aistudio.openSelectKey();
        }
    }

    setLoading(true);
    setError(null);
    setVideoUrl(null);

    const url = await generateTravelVideo(prompt);
    if (url) {
      setVideoUrl(url);
    } else {
      setError("දැනට පද්ධතියේ ඇති අධික තදබදය නිසා වීඩියෝව නිර්මාණය කිරීමට නොහැකි විය. කරුණාකර සුළු මොහොතකින් නැවත උත්සාහ කරන්න.");
    }
    setLoading(false);
  };

  return (
    <div className="bg-slate-50 dark:bg-slate-950 min-h-screen py-40">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <header className="text-center mb-24">
          <div className="inline-flex items-center space-x-3 px-8 py-3 bg-indigo-600 text-white rounded-full text-[11px] font-black uppercase tracking-[0.5em] mb-12 shadow-2xl border border-white/20">
            <Video size={18} className="animate-pulse" /> <span>Next-Gen Cinematic Studio</span>
          </div>
          <h1 className="text-6xl md:text-9xl font-black text-gray-900 dark:text-white tracking-tighter leading-none mb-12">
            AI <span className="text-gradient">Cinematic.</span>
          </h1>
          <p className="text-2xl text-gray-500 dark:text-slate-400 max-w-2xl mx-auto font-medium leading-relaxed">
            ගූගල් Veo තාක්ෂණයෙන් ඕනෑම ගමනාන්තයක 4K සිනමාත්මක දර්ශනයක් තත්පර කිහිපයකින් නිර්මාණය කරගන්න.
          </p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          <div className="space-y-12">
            <div className="bg-white dark:bg-slate-900 p-12 rounded-[4rem] shadow-5xl border border-gray-100 dark:border-slate-800 relative overflow-hidden group">
               <div className="absolute top-0 right-0 p-12 text-indigo-500/5 rotate-12 group-hover:rotate-0 transition-transform duration-1000"><Wand2 size={200} /></div>
               <h2 className="text-3xl font-black text-gray-900 dark:text-white mb-10 flex items-center relative z-10">
                  <Sparkles className="mr-4 text-indigo-600" /> Vision Studio
               </h2>
               
               <div className="space-y-8 relative z-10">
                  <div className="space-y-4">
                    <label className="text-[10px] font-black uppercase tracking-widest text-gray-400 ml-4">Destination Prompt</label>
                    <textarea 
                      value={prompt}
                      onChange={(e) => setPrompt(e.target.value)}
                      placeholder="e.g. Aerial view of Sigiriya Rock at sunrise with mist..." 
                      className="w-full p-10 bg-gray-50 dark:bg-slate-800 border-none rounded-[3rem] font-black text-xl md:text-2xl focus:ring-4 focus:ring-indigo-500/10 transition-all placeholder-gray-300 dark:text-white"
                      rows={4}
                    ></textarea>
                  </div>

                  <button 
                    onClick={handleGenerate}
                    disabled={loading || !prompt}
                    className="w-full py-10 bg-indigo-600 text-white rounded-[3rem] font-black uppercase tracking-[0.3em] text-xs shadow-3xl hover:bg-sky-500 transition-all active:scale-95 disabled:opacity-50 flex items-center justify-center space-x-4"
                  >
                    {loading ? <Loader2 className="animate-spin" /> : <Play size={18} />}
                    <span>{loading ? 'Generating 4K Footage...' : 'Initialize Vision Gen'}</span>
                  </button>
                  
                  <div className="flex items-center justify-center space-x-3 text-indigo-600 font-black text-[10px] uppercase tracking-widest bg-indigo-50 dark:bg-indigo-950/30 px-6 py-3 rounded-2xl">
                    <ShieldCheck size={16} /> <span>Powered by Veo 3.1 Fast</span>
                  </div>
               </div>
            </div>
            
            <div className="p-10 bg-gray-900 text-white rounded-[4rem] shadow-3xl">
               <div className="flex items-start space-x-6">
                 <div className="p-4 bg-white/10 rounded-2xl text-sky-400"><Info size={24} /></div>
                 <div>
                    <h4 className="text-xl font-black mb-2 uppercase tracking-tight">Intelligence Note</h4>
                    <p className="text-gray-400 text-sm font-medium leading-relaxed">
                      වීඩියෝව නිර්මාණය වීමට මිනිත්තු කිහිපයක් ගත විය හැක. මෙලෙස නිර්මාණය වන දර්ශන ඔබගේ සංචාරක සැලසුම් වලට පෙර එම ස්ථානය ගැන අදහසක් ලබා ගැනීමට උපකාරී වේ.
                    </p>
                 </div>
               </div>
            </div>
          </div>

          <div className="relative">
            {videoUrl ? (
              <div className="animate-in zoom-in duration-700">
                <div className="bg-gray-950 aspect-video rounded-[4rem] overflow-hidden shadow-5xl border-8 border-white dark:border-slate-800 relative group">
                   <video 
                    src={videoUrl} 
                    controls 
                    autoPlay 
                    loop 
                    className="w-full h-full object-cover"
                   />
                   <div className="absolute top-8 right-8 opacity-0 group-hover:opacity-100 transition-opacity">
                      <a 
                        href={videoUrl} 
                        download="wanderluxe-cinematic.mp4" 
                        className="p-5 bg-white text-gray-900 rounded-2xl shadow-2xl flex items-center justify-center hover:scale-110 transition-transform"
                      >
                        <Download size={24} />
                      </a>
                   </div>
                </div>
                <div className="mt-12 text-center">
                   <p className="text-gray-500 font-black uppercase tracking-widest text-xs flex items-center justify-center space-x-3">
                     <Sparkles size={16} className="text-amber-400" />
                     <span>High-Precision Visual Asset Ready</span>
                   </p>
                </div>
              </div>
            ) : loading ? (
              <div className="bg-white dark:bg-slate-900 aspect-video rounded-[4rem] border-4 border-dashed border-gray-100 dark:border-slate-800 flex flex-col items-center justify-center p-12 text-center animate-pulse shadow-xl">
                 <Loader2 size={64} className="text-indigo-600 animate-spin mb-8" />
                 <h3 className="text-2xl font-black text-gray-900 dark:text-white mb-4">Rendering Cinematic Node...</h3>
                 <p className="text-gray-400 font-medium max-w-xs">Connecting to Google Satellite Visualizers to build your dreamscape.</p>
              </div>
            ) : (
              <div className="bg-white dark:bg-slate-900 aspect-video rounded-[4rem] border-4 border-dashed border-gray-100 dark:border-slate-800 flex flex-col items-center justify-center p-12 text-center group shadow-xl">
                 <div className="w-24 h-24 bg-gray-50 dark:bg-slate-800 rounded-[2rem] flex items-center justify-center text-gray-300 mb-8 group-hover:rotate-12 transition-transform">
                    <Video size={48} />
                 </div>
                 <h3 className="text-xl font-black text-gray-400">Empty Vision Grid</h3>
                 <p className="text-gray-300 text-sm font-medium mt-4">Enter a destination to witness AI cinematic brilliance.</p>
              </div>
            )}
            
            {error && (
              <div className="mt-8 p-8 bg-rose-50 text-rose-600 rounded-[2.5rem] border border-rose-100 flex items-center space-x-4 animate-in fade-in">
                 <X size={24} className="shrink-0" />
                 <p className="text-sm font-bold">{error}</p>
              </div>
            )}
            
            <AdUnit type="Sidebar" className="mt-12" />
          </div>
        </div>
      </div>
    </div>
  );
};
