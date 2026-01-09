
import React, { useState, useEffect } from 'react';
import { ShieldAlert, MapPin, ShieldCheck, Loader2, Info, Search, Zap, Shield, HelpCircle, ExternalLink } from 'lucide-react';
import { getEmergencyIntel } from '../services/gemini';

export const Emergency: React.FC = () => {
  const [location, setLocation] = useState('');
  const [intel, setIntel] = useState<{text: string, sources: any[]} | null>(null);
  const [loading, setLoading] = useState(false);

  const fetchEmergency = async () => {
    if (!location) return;
    setLoading(true);
    const result = await getEmergencyIntel(location);
    setIntel(result);
    setLoading(false);
  };

  return (
    <div className="bg-gray-50 min-h-screen py-32">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <header className="text-center mb-16">
          <div className="inline-flex items-center space-x-3 px-6 py-2 bg-rose-50 text-rose-600 rounded-full text-[10px] font-black uppercase tracking-[0.4em] mb-6 border border-rose-100">
            <ShieldAlert size={16} /> <span>Safety & Security Intelligence</span>
          </div>
          <h1 className="text-5xl md:text-7xl font-black text-gray-900 tracking-tighter mb-6">Security <span className="text-rose-600">First.</span></h1>
          <p className="text-xl text-gray-500 font-bold">AI-Powered safety protocols for every Sri Lankan destination.</p>
        </header>

        <div className="glass p-12 rounded-[3.5rem] shadow-4xl border-white mb-12">
          <div className="flex flex-col md:flex-row gap-4">
             <div className="flex-grow relative">
                <MapPin className="absolute left-6 top-1/2 -translate-y-1/2 text-gray-400" />
                <input 
                  type="text" 
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  placeholder="Where are you? (e.g. Ella, Kandy)" 
                  className="w-full pl-16 pr-6 py-6 bg-gray-50 border-none rounded-3xl font-black text-xl placeholder-gray-300 outline-none focus:ring-4 focus:ring-rose-500/10 transition-all"
                />
             </div>
             <button 
                onClick={fetchEmergency}
                disabled={loading || !location}
                className="px-12 py-6 bg-rose-600 text-white rounded-3xl font-black uppercase tracking-widest text-xs hover:bg-gray-900 transition-all shadow-2xl shadow-rose-600/20 active:scale-95 disabled:opacity-50"
             >
                {loading ? <Loader2 className="animate-spin" /> : 'Get Protocols'}
             </button>
          </div>
        </div>

        {intel ? (
          <div className="space-y-8 animate-in fade-in slide-in-from-top-4 duration-500">
             <div className="p-12 bg-white rounded-[3rem] border border-gray-100 shadow-2xl">
                <div className="flex items-center space-x-4 mb-8">
                   <div className="p-3 bg-emerald-50 text-emerald-600 rounded-2xl">
                      <ShieldCheck size={24} />
                   </div>
                   <h3 className="text-2xl font-black text-gray-900">Verified Safety Report</h3>
                </div>
                <div className="prose prose-lg max-w-none whitespace-pre-line text-gray-600 font-medium leading-relaxed mb-8">
                   {intel.text}
                </div>

                {/* Display search grounding sources as required by Gemini API guidelines */}
                {intel.sources && intel.sources.length > 0 && (
                  <div className="mt-8 pt-8 border-t border-gray-100">
                    <p className="text-[10px] font-black uppercase tracking-widest text-rose-500 mb-4">Verification Sources:</p>
                    <div className="flex flex-wrap gap-3">
                      {intel.sources.map((source: any, i: number) => (
                        source.web && (
                          <a key={i} href={source.web.uri} target="_blank" rel="noopener noreferrer" className="flex items-center space-x-2 text-[10px] bg-rose-50 hover:bg-rose-100 px-4 py-2 rounded-xl transition-all border border-rose-100 text-rose-700">
                            <span className="truncate max-w-[150px] font-bold">{source.web.title}</span>
                            <ExternalLink size={12} />
                          </a>
                        )
                      ))}
                    </div>
                  </div>
                )}
             </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
             <div className="p-10 bg-gray-900 text-white rounded-[3rem] flex flex-col items-center text-center group hover:bg-rose-900 transition-colors duration-500">
                <Shield className="text-rose-500 mb-6 group-hover:scale-110 transition-transform" size={48} />
                <h4 className="text-xl font-black mb-2 uppercase tracking-tighter">Police Presence</h4>
                <p className="text-gray-400 font-bold uppercase tracking-widest text-[10px]">Security Protocols & Station Locations</p>
             </div>
             <div className="p-10 bg-gray-900 text-white rounded-[3rem] flex flex-col items-center text-center group hover:bg-emerald-900 transition-colors duration-500">
                <ShieldCheck className="text-emerald-500 mb-6 group-hover:scale-110 transition-transform" size={48} />
                <h4 className="text-xl font-black mb-2 uppercase tracking-tighter">Medical Access</h4>
                <p className="text-gray-400 font-bold uppercase tracking-widest text-[10px]">Nearby Health Services & Ambulance Info</p>
             </div>
          </div>
        )}
        
        <div className="mt-20 p-8 bg-indigo-50 rounded-[2.5rem] border border-indigo-100 flex items-start space-x-6">
           <Info className="text-indigo-500 shrink-0 mt-1" />
           <p className="text-xs text-indigo-900/60 font-medium leading-relaxed italic">
             This safety intelligence is generated using real-time grounding. For privacy and security reasons, we do not provide direct phone numbers for local authorities or medical facilities. Please contact official services through standard government protocols if needed.
           </p>
        </div>
      </div>
    </div>
  );
};
