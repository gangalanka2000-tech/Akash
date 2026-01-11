
import React, { useState, useEffect, useMemo } from 'react';
import { Destination } from '../types';
import {
  ArrowLeft, Calendar, CreditCard, Star, CheckCircle,
  Languages, ShieldCheck, Sparkles, CloudSun,
  Thermometer, Wind, Zap, ExternalLink,
  Utensils, Heart, Loader2, ArrowRight, Compass,
  Wifi, Coffee, ShieldAlert, Users, Map, TrainFront, Scale, Info, History, Bed, MessageSquare, User, Send
} from 'lucide-react';
import { getLocalTips, getRealTimeWeather, getTravelVibe, getTransportIntel, getEntryProtocols, getHotelIntel } from '../services/gemini';
import { AdUnit } from './AdUnit';
import { NearbyExplorer } from './NearbyExplorer';
import { DESTINATIONS } from '../constants';

interface Comment {
  id: string;
  name: string;
  text: string;
  rating: number;
  date: string;
}

interface DestinationDetailProps {
  destination: Destination;
  onBack: () => void;
}

export const DestinationDetail: React.FC<DestinationDetailProps> = ({ destination, onBack }) => {
  const [tips, setTips] = useState<string>('');
  const [weatherData, setWeatherData] = useState<{ text: string, sources: any[] }>({ text: '', sources: [] });
  const [vibe, setVibe] = useState<string>('');
  const [transport, setTransport] = useState<{ text: string, sources: any[] }>({ text: '', sources: [] });
  const [protocols, setProtocols] = useState<{ text: string, sources: any[] }>({ text: '', sources: [] });
  const [hotels, setHotels] = useState<{ text: string, sources: any[] }>({ text: '', sources: [] });

  const [loadingTips, setLoadingTips] = useState(true);
  const [loadingWeather, setLoadingWeather] = useState(true);
  const [loadingVibe, setLoadingVibe] = useState(true);
  const [loadingTransport, setLoadingTransport] = useState(true);
  const [loadingProtocols, setLoadingProtocols] = useState(true);
  const [loadingHotels, setLoadingHotels] = useState(true);

  const [lang, setLang] = useState<'en' | 'si'>('en');

  // Comment System
  const [comments, setComments] = useState<Comment[]>([]);
  const [newComment, setNewComment] = useState({ name: '', text: '', rating: 5 });

  // SEO
  useEffect(() => {
    document.title = `${destination.name} | Elite Heritage Guide 2026`;
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute('content', destination.description);

    // Load comments
    const saved = localStorage.getItem(`comments_dest_${destination.id}`);
    if (saved) setComments(JSON.parse(saved));
  }, [destination]);

  useEffect(() => {
    const fetchData = async () => {
      setLoadingTips(true);
      setLoadingWeather(true);
      setLoadingVibe(true);
      setLoadingTransport(true);
      setLoadingProtocols(true);
      setLoadingHotels(true);

      const [tipsData, wData, vibeData, transData, protoData, hotelData] = await Promise.all([
        getLocalTips(destination.name, lang),
        getRealTimeWeather(destination.name, lang),
        getTravelVibe(destination.name, lang),
        getTransportIntel(destination.name, lang),
        getEntryProtocols(destination.name, destination.category, lang),
        getHotelIntel(destination.name, {}, destination.category, lang)
      ]);

      setTips(tipsData || '');
      setWeatherData(wData || { text: '', sources: [] });
      setVibe(vibeData || '');
      setTransport(transData || { text: '', sources: [] });
      setProtocols(protoData || { text: '', sources: [] });
      setHotels(hotelData || { text: '', sources: [] });

      setLoadingTips(false);
      setLoadingWeather(false);
      setLoadingVibe(false);
      setLoadingTransport(false);
      setLoadingProtocols(false);
      setLoadingHotels(false);
    };
    fetchData();
  }, [destination, lang]);

  const handleCommentSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newComment.name || !newComment.text) return;

    const comment: Comment = {
      id: Date.now().toString(),
      name: newComment.name,
      text: newComment.text,
      rating: newComment.rating,
      date: new Date().toLocaleDateString()
    };

    const updated = [comment, ...comments];
    setComments(updated);
    localStorage.setItem(`comments_dest_${destination.id}`, JSON.stringify(updated));
    setNewComment({ name: '', text: '', rating: 5 });
  };

  const nomadStats = useMemo(() => ({
    wifi: Math.floor(Math.random() * (100 - 20) + 20),
    crowd: Math.floor(Math.random() * (90 - 10) + 10),
    safety: destination.rating > 4.5 ? 'Elite' : 'Verified'
  }), [destination]);

  const displayTitle = lang === 'si' && destination.nameSi ? destination.nameSi : destination.name;
  const displayDesc = lang === 'si' && destination.descriptionSi ? destination.descriptionSi : destination.description;

  return (
    <div className="bg-transparent min-h-screen pb-32 transition-colors duration-500">
      {/* Cinematic Header */}
      <div className="relative h-[85vh] bg-gray-950 overflow-hidden">
        <div
          className={`absolute inset-0 opacity-60 blur-[150px] scale-150 animate-pulse`}
          style={{
            backgroundImage: `url(${destination.image})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center'
          }}
        ></div>
        <div
          className="absolute inset-0 bg-no-repeat bg-center opacity-40 group-hover:opacity-60 transition-opacity duration-1000"
          style={{
            backgroundImage: `url(${destination.image})`,
            backgroundSize: 'cover'
          }}
        ></div>
        <div className="absolute inset-0 bg-gradient-to-t from-[#f8fafc] via-transparent to-transparent dark:from-[#020617]"></div>


        <button
          onClick={onBack}
          className="absolute top-10 left-10 p-5 glass rounded-full text-gray-900 dark:text-white hover:scale-110 transition-all z-20 shadow-2xl border-white/40 group"
        >
          <ArrowLeft size={24} className="group-hover:-translate-x-1 transition-transform" />
        </button>

        <div className="absolute top-10 right-10 z-20 flex items-center space-x-6">
          <button
            onClick={() => setLang(lang === 'en' ? 'si' : 'en')}
            className="flex items-center space-x-3 px-8 py-4 bg-indigo-600 text-white font-black rounded-full shadow-2xl hover:bg-sky-500 transition-all uppercase tracking-widest text-[10px]"
          >
            <Languages size={18} />
            <span>{lang === 'en' ? 'සිංහල' : 'English'}</span>
          </button>
        </div>

        <div className="absolute bottom-32 left-0 right-0 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-5xl">
            <div className={lang === 'si' ? 'si-text' : ''}>
              <div className="flex items-center space-x-6 mb-10">
                <span className="bg-white/10 backdrop-blur-3xl text-indigo-400 px-8 py-2.5 rounded-2xl text-[11px] font-black uppercase tracking-[0.4em] border border-white/10">{destination.category} SECTOR</span>
                <span className="glass text-gray-900 dark:text-white px-8 py-2.5 rounded-2xl text-[11px] font-black flex items-center shadow-xl border-white/20 uppercase tracking-widest">
                  <Star size={16} className="mr-3 fill-amber-400 text-amber-400" /> Score: {destination.rating.toFixed(1)}
                </span>
              </div>
              <h1 className="text-8xl md:text-[13rem] font-black tracking-tighter leading-[0.75] text-gray-900 dark:text-white mb-6">
                {displayTitle}
              </h1>
              {/* Photo Disclaimer - Small & Legal */}
              <div className="mb-6 flex items-center space-x-2 text-[9px] font-bold text-gray-500/60 uppercase tracking-widest">
                <Info size={10} />
                <span>Illustrative Asset. Rights remain with owners.</span>
              </div>
              <p className="text-2xl md:text-5xl text-gray-500 dark:text-slate-400 font-black max-w-5xl leading-[1.1]">
                {displayDesc}
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-20 relative z-30">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {[
            { label: 'Prime Window', val: destination.bestTime, icon: <Calendar />, color: 'amber' },
            { label: 'Budget Grid', val: destination.estimatedCost, icon: <CreditCard />, color: 'sky' },
            { label: 'Wi-Fi Speed', val: `${nomadStats.wifi} Mbps`, icon: <Wifi />, color: 'indigo' },
            { label: 'Security Level', val: nomadStats.safety, icon: <ShieldCheck />, color: 'emerald' }
          ].map((stat, i) => (
            <div key={i} className="glass p-12 rounded-[4rem] shadow-6xl border-white flex flex-col items-center text-center group hover:-translate-y-4 transition-all duration-700">
              <div className={`w-24 h-24 bg-${stat.color}-500/10 rounded-3xl flex items-center justify-center text-${stat.color}-500 mb-8`}>
                {stat.icon}
              </div>
              <p className="text-[11px] font-black uppercase tracking-[0.4em] text-gray-400 mb-3">{stat.label}</p>
              <p className="text-3xl font-black text-gray-900 dark:text-white tracking-tight">{stat.val}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-40">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-24">
          <div className="lg:col-span-2 space-y-40">

            {/* Stay Intelligence */}
            <section className="relative group">
              <div className="flex items-center space-x-8 mb-16">
                <div className="p-6 bg-amber-600 text-white rounded-3xl shadow-4xl">
                  <Bed size={40} />
                </div>
                <div>
                  <h2 className="text-5xl font-black tracking-tighter text-gray-900 dark:text-white">Stay Intelligence</h2>
                  <p className="text-amber-600 font-black uppercase tracking-[0.5em] text-[10px]">Elite Accomodation Grid</p>
                </div>
              </div>
              <div className="bg-white dark:bg-slate-900/50 p-12 md:p-24 rounded-[5rem] border border-gray-100 dark:border-slate-800 shadow-6xl">
                {loadingHotels ? <Loader2 className="animate-spin mx-auto text-amber-600" size={48} /> : (
                  <div className="prose dark:prose-invert max-w-none text-2xl font-medium text-gray-600 dark:text-slate-300 whitespace-pre-line leading-relaxed">
                    {hotels.text}
                  </div>
                )}
              </div>
            </section>

            {/* Transport Intelligence */}
            <section className="relative group">
              <div className="flex items-center space-x-8 mb-16">
                <div className="p-6 bg-indigo-600 text-white rounded-3xl shadow-4xl">
                  <TrainFront size={40} />
                </div>
                <div>
                  <h2 className="text-5xl font-black tracking-tighter text-gray-900 dark:text-white">Transport Hub</h2>
                  <p className="text-indigo-600 font-black uppercase tracking-[0.5em] text-[10px]">Neural Logistics Grid</p>
                </div>
              </div>
              <div className="bg-white dark:bg-slate-900/50 p-12 md:p-24 rounded-[5rem] border border-gray-100 dark:border-slate-800 shadow-6xl">
                {loadingTransport ? <Loader2 className="animate-spin mx-auto text-indigo-600" size={48} /> : (
                  <div className="prose dark:prose-invert max-w-none text-2xl font-medium text-gray-600 dark:text-slate-300 whitespace-pre-line leading-relaxed">
                    {transport.text}
                  </div>
                )}
              </div>
            </section>

            <NearbyExplorer location={destination.name} />

            {/* COMMENT & REVIEW SECTION */}
            <section className="bg-gray-50 dark:bg-slate-900 p-12 md:p-20 rounded-[5rem] border border-gray-100 dark:border-slate-800">
              <h3 className="text-4xl font-black text-gray-900 dark:text-white mb-4 tracking-tighter">Node Reviews</h3>
              <p className="text-gray-400 font-bold uppercase tracking-widest text-[10px] mb-16">Share your field intelligence for {destination.name}.</p>

              <form onSubmit={handleCommentSubmit} className="space-y-8 mb-20">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="space-y-4">
                    <label className="text-[10px] font-black uppercase text-gray-400 ml-4">Full Name</label>
                    <input
                      type="text"
                      value={newComment.name}
                      onChange={(e) => setNewComment({ ...newComment, name: e.target.value })}
                      placeholder="John Pioneer"
                      className="w-full p-6 bg-white dark:bg-slate-800 border-none rounded-2xl font-bold focus:ring-4 focus:ring-indigo-500/10"
                    />
                  </div>
                  <div className="space-y-4">
                    <label className="text-[10px] font-black uppercase text-gray-400 ml-4">Rating</label>
                    <div className="flex space-x-2 h-16 items-center">
                      {[1, 2, 3, 4, 5].map(s => (
                        <button key={s} type="button" onClick={() => setNewComment({ ...newComment, rating: s })}>
                          <Star size={24} className={newComment.rating >= s ? 'text-amber-500 fill-amber-500' : 'text-gray-200'} />
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
                <div className="space-y-4">
                  <label className="text-[10px] font-black uppercase text-gray-400 ml-4">Detailed Intel</label>
                  <textarea
                    value={newComment.text}
                    onChange={(e) => setNewComment({ ...newComment, text: e.target.value })}
                    placeholder="Share tips, crowds, or hidden spots..."
                    className="w-full p-8 bg-white dark:bg-slate-800 border-none rounded-[2.5rem] font-medium text-lg focus:ring-4 focus:ring-indigo-500/10"
                    rows={4}
                  ></textarea>
                </div>
                <button type="submit" className="px-16 py-6 bg-gray-900 dark:bg-white dark:text-gray-900 text-white rounded-3xl font-black uppercase tracking-widest text-[10px] shadow-3xl flex items-center space-x-4">
                  <Send size={16} />
                  <span>Post Intelligence</span>
                </button>
              </form>

              <div className="space-y-8">
                {comments.length > 0 ? comments.map(c => (
                  <div key={c.id} className="bg-white dark:bg-slate-800 p-10 rounded-[3rem] shadow-sm border border-gray-100 dark:border-white/5">
                    <div className="flex justify-between items-start mb-6">
                      <div className="flex items-center space-x-4">
                        <div className="w-12 h-12 bg-indigo-50 rounded-xl flex items-center justify-center text-indigo-500 font-black">{c.name[0]}</div>
                        <div>
                          <h5 className="font-black text-gray-900 dark:text-white">{c.name}</h5>
                          <p className="text-[9px] font-bold text-gray-400 uppercase tracking-widest">{c.date}</p>
                        </div>
                      </div>
                      <div className="flex space-x-1">
                        {[...Array(c.rating)].map((_, i) => <Star key={i} size={12} className="text-amber-500 fill-amber-500" />)}
                      </div>
                    </div>
                    <p className="text-gray-600 dark:text-slate-400 font-medium leading-relaxed italic">"{c.text}"</p>
                  </div>
                )) : (
                  <div className="text-center py-20 border-2 border-dashed border-gray-200 dark:border-slate-800 rounded-[3rem]">
                    <MessageSquare className="mx-auto text-gray-200 mb-4" size={48} />
                    <p className="text-gray-400 font-bold">No traveler reports for this node yet.</p>
                  </div>
                )}
              </div>
            </section>

            <AdUnit type="In-Article" />
          </div>

          <aside className="space-y-16">
            <div className="sticky top-32 space-y-16">
              <div className="glass p-12 rounded-[4rem] border-white/50 text-center shadow-6xl">
                <h3 className="text-[10px] font-black uppercase tracking-[0.5em] text-indigo-600 mb-8">Node Summary</h3>
                <div className="space-y-8 text-left">
                  <div className="pb-8 border-b border-gray-100 dark:border-slate-800 flex justify-between">
                    <span className="text-[11px] font-black text-gray-400 uppercase">Bureau Score</span>
                    <span className="text-xl font-black text-gray-900 dark:text-white">{destination.rating.toFixed(1)}</span>
                  </div>
                  <div className="pb-8 border-b border-gray-100 dark:border-slate-800 flex justify-between">
                    <span className="text-[11px] font-black text-gray-400 uppercase">Sector Status</span>
                    <span className="text-xl font-black text-emerald-600">Verified</span>
                  </div>
                  <button className="w-full py-6 bg-gray-900 dark:bg-white dark:text-gray-900 text-white rounded-3xl font-black uppercase tracking-widest text-[10px] shadow-3xl hover:bg-amber-600 hover:text-white transition-all">
                    Book Your Stay
                  </button>
                </div>
              </div>
              <AdUnit type="Sidebar" />
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
};
