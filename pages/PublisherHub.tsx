
import React, { useState, useEffect } from 'react';
import { 
  LayoutDashboard, CheckCircle2, Globe, Search, BarChart3, 
  ShieldCheck, Zap, ArrowRight, Settings, DollarSign, 
  PenTool, Lightbulb, Loader2, Sparkles, Send, MapPin, 
  Trash2, MessageSquareQuote, Check, FileText, History
} from 'lucide-react';
import { enhanceExperienceToArticle } from '../services/gemini';
import { DESTINATIONS } from '../constants';

export const PublisherHub: React.FC = () => {
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({ location: 'Ella', experience: '' });
  const [preview, setPreview] = useState<any>(null);
  const [publishedPosts, setPublishedPosts] = useState<any[]>([]);

  useEffect(() => {
    const saved = localStorage.getItem('wanderluxe_user_posts');
    if (saved) setPublishedPosts(JSON.parse(saved));
  }, []);

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.experience.trim()) return;
    setLoading(true);
    const result = await enhanceExperienceToArticle(formData.location, formData.experience, 'si');
    setPreview(result);
    setLoading(false);
  };

  const handlePublish = () => {
    if (!preview) return;
    const newPost = {
      ...preview,
      id: `user-generated-${Date.now()}`,
      excerpt: preview.content.substring(0, 150) + '...',
      image: 'from-emerald-500 to-teal-500',
      location: formData.location
    };
    const updated = [newPost, ...publishedPosts];
    setPublishedPosts(updated);
    localStorage.setItem('wanderluxe_user_posts', JSON.stringify(updated));
    window.dispatchEvent(new CustomEvent('posts-updated'));
    setPreview(null);
    setFormData({ location: 'Ella', experience: '' });
    alert("ඔබේ සටහන සාර්ථකව ලිපියක් බවට පත් කර පළ කළා! (Story Committed & Published)");
  };

  const deletePost = (id: string) => {
    if (window.confirm("මෙම ලිපිය මකා දැමීමට ඔබට විශ්වාසද?")) {
      const updated = publishedPosts.filter(p => p.id !== id);
      setPublishedPosts(updated);
      localStorage.setItem('wanderluxe_user_posts', JSON.stringify(updated));
      window.dispatchEvent(new CustomEvent('posts-updated'));
    }
  };

  return (
    <div className="bg-slate-50 min-h-screen py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <header className="mb-20">
          <div className="inline-flex items-center space-x-3 px-6 py-2 bg-indigo-600 text-white rounded-full text-[10px] font-black uppercase tracking-[0.4em] mb-8 shadow-xl">
            <Sparkles size={16} />
            <span>WanderLuxe Editorial Bureau</span>
          </div>
          <h1 className="text-5xl md:text-8xl font-black text-gray-900 tracking-tighter mb-6 leading-none">
            Field Notes <br /> to <span className="text-indigo-600">Feature.</span>
          </h1>
          <p className="text-xl text-gray-500 font-medium max-w-3xl leading-relaxed">
            ඔබේ සංචාරක අත්දැකීම් (Field Notes) ලබා දෙන්න. අපේ AI කර්තෘ මණ්ඩලය එය ලොවම කියවන වෘත්තීය මට්ටමේ සංචාරක ලිපියක් බවට පත් කර අදාළ පිටුවල පළ කරනු ඇත.
          </p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-16 items-start">
          
          {/* Main Editorial Desk */}
          <div className="lg:col-span-2 space-y-16">
            <section className="bg-white p-12 md:p-20 rounded-[4rem] shadow-2xl border border-gray-100 relative overflow-hidden">
               <div className="absolute top-0 right-0 p-16 text-indigo-500/5 rotate-12"><FileText size={200} /></div>
               <h2 className="text-3xl font-black mb-12 flex items-center">
                  <PenTool className="mr-4 text-indigo-600" /> Start Your Chronicles
               </h2>
               
               <form onSubmit={handleGenerate} className="space-y-10 relative z-10">
                  <div className="space-y-4">
                    <label className="text-[10px] font-black uppercase tracking-widest text-gray-400 flex items-center">
                      <MapPin size={12} className="mr-2 text-indigo-600" /> Where did you go?
                    </label>
                    <select 
                      value={formData.location}
                      onChange={(e) => setFormData({...formData, location: e.target.value})}
                      className="w-full bg-gray-50 border-none rounded-3xl p-8 font-black text-2xl focus:ring-4 focus:ring-indigo-500/10 transition-all appearance-none cursor-pointer"
                    >
                      {DESTINATIONS.filter(d => d.category === 'Local').map(d => (
                        <option key={d.id} value={d.name}>{d.name} {d.nameSi && `(${d.nameSi})`}</option>
                      ))}
                    </select>
                  </div>

                  <div className="space-y-4">
                    <label className="text-[10px] font-black uppercase tracking-widest text-gray-400">Describe Your Experience (Field Notes)</label>
                    <textarea 
                      required
                      value={formData.experience}
                      onChange={(e) => setFormData({...formData, experience: e.target.value})}
                      rows={8}
                      placeholder="ඔබේ සංචාරයේදී සිදුවූ දේ, ඔබ දුටු විශේෂ ස්ථාන, කෑ බී දේවල් හෝ වෙනත් ඕනෑම දෙයක් මෙහි සටහන් කරන්න..."
                      className="w-full bg-gray-50 border-none rounded-[3rem] p-10 font-bold text-lg focus:ring-4 focus:ring-indigo-500/10 transition-all placeholder-gray-300 si-text"
                    ></textarea>
                  </div>

                  <button 
                    type="submit"
                    disabled={loading || !formData.experience}
                    className="w-full py-10 bg-indigo-600 text-white rounded-[3rem] font-black uppercase tracking-[0.2em] text-xs shadow-3xl flex items-center justify-center space-x-4 hover:bg-sky-500 transition-all active:scale-95 disabled:opacity-50"
                  >
                    {loading ? <Loader2 className="animate-spin" /> : <Zap />}
                    <span>Transform Notes into Article</span>
                  </button>
               </form>

               {/* AI Editor Preview Section */}
               {preview && (
                 <div className="mt-20 pt-20 border-t-2 border-dashed border-gray-100 animate-in fade-in slide-in-from-bottom-8">
                    <div className="flex items-center justify-between mb-10">
                       <div className="flex items-center space-x-3">
                          <Sparkles className="text-amber-500" />
                          <h3 className="text-xl font-black text-indigo-600 uppercase tracking-widest">AI Editorial Draft</h3>
                       </div>
                       <span className="px-5 py-2 bg-emerald-50 text-emerald-600 rounded-2xl text-[10px] font-black uppercase tracking-widest border border-emerald-100">Ready for Publication</span>
                    </div>
                    <div className="bg-slate-50 p-12 rounded-[4rem] mb-12 border border-slate-100">
                       <h4 className="text-3xl font-black mb-10 si-text leading-tight">{preview.title}</h4>
                       <div className="prose prose-xl max-w-none si-text text-gray-600 leading-relaxed max-h-[600px] overflow-y-auto pr-6 custom-scrollbar">
                          {preview.content}
                       </div>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <button 
                        onClick={handlePublish}
                        className="py-8 bg-emerald-500 text-white rounded-[2.5rem] font-black uppercase tracking-widest text-xs shadow-2xl hover:bg-emerald-600 transition-all flex items-center justify-center space-x-4"
                      >
                        <Check /> <span>Commit & Publish Live</span>
                      </button>
                      <button 
                        onClick={() => setPreview(null)}
                        className="py-8 bg-gray-100 text-gray-400 rounded-[2.5rem] font-black uppercase tracking-widest text-xs hover:bg-rose-50 hover:text-rose-500 transition-all"
                      >
                        Discard Draft
                      </button>
                    </div>
                 </div>
               )}
            </section>

            {/* Live Contributions Inventory */}
            {publishedPosts.length > 0 && (
              <section className="space-y-12">
                 <div className="flex items-center justify-between">
                    <h2 className="text-4xl font-black text-gray-900 tracking-tighter flex items-center">
                       <History className="mr-4 text-indigo-600" /> Your Contributions
                    </h2>
                    <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest bg-white px-4 py-2 rounded-xl shadow-sm">{publishedPosts.length} Assets Live</span>
                 </div>
                 <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {publishedPosts.map(post => (
                      <div key={post.id} className="group bg-white p-10 rounded-[4rem] shadow-xl border border-gray-100 hover:border-indigo-200 transition-all">
                         <div className="flex items-center justify-between mb-8">
                            <span className="text-[10px] font-black uppercase text-indigo-600 bg-indigo-50 px-4 py-1.5 rounded-xl">{post.location}</span>
                            <button onClick={() => deletePost(post.id)} className="w-10 h-10 bg-gray-50 text-gray-300 hover:bg-rose-50 hover:text-rose-500 rounded-full flex items-center justify-center transition-all"><Trash2 size={16} /></button>
                         </div>
                         <h4 className="text-xl font-black line-clamp-2 si-text mb-8 leading-tight group-hover:text-indigo-600 transition-colors">{post.title}</h4>
                         <div className="flex items-center justify-between pt-8 border-t border-gray-50">
                            <button 
                              onClick={() => window.dispatchEvent(new CustomEvent('navigate', { detail: { page: 'blog-post', id: post.id } }))}
                              className="flex items-center text-[10px] font-black uppercase text-gray-400 group-hover:text-indigo-600 transition-colors"
                            >
                               <span>View Live Report</span>
                               <ArrowRight size={14} className="ml-2 group-hover:translate-x-3 transition-transform" />
                            </button>
                            <span className="text-[9px] font-black text-emerald-500 uppercase tracking-widest">Active Asset</span>
                         </div>
                      </div>
                    ))}
                 </div>
              </section>
            )}
          </div>

          {/* Editorial Guidelines & Strategy */}
          <aside className="space-y-12 lg:sticky lg:top-32">
            <div className="bg-gray-900 text-white p-12 rounded-[4rem] shadow-3xl relative overflow-hidden group border border-white/10">
               <div className="absolute top-0 right-0 p-10 text-white/5 group-hover:scale-110 transition-transform duration-1000"><Lightbulb size={150} /></div>
               <h3 className="text-2xl font-black mb-8 flex items-center">
                  <ShieldCheck className="mr-3 text-indigo-400" /> Editor's Tips
               </h3>
               <div className="space-y-8 text-indigo-100 font-medium leading-relaxed">
                  <div className="space-y-2">
                    <p className="text-[10px] font-black text-indigo-400 uppercase tracking-widest">Precision</p>
                    <p>ඔබ ගිය ස්ථාන වල නම (Names) නිවැරදිව සඳහන් කරන්න. එවිට අපට එම පිටුවලට ලිපිය නිවැරදිව යොමු කළ හැක.</p>
                  </div>
                  <div className="space-y-2">
                    <p className="text-[10px] font-black text-indigo-400 uppercase tracking-widest">Atmosphere</p>
                    <p>ඔබට දැනුණු දේ ලියන්න. උදාහරණයක් ලෙස "ඇල්ලේ හුලඟ, සීගිරියේ පියගැටපෙළ" වැනි විස්තර AI එකට වඩාත් හොඳින් ලිවීමට උදවු වේ.</p>
                  </div>
               </div>
            </div>

            <div className="bg-white p-12 rounded-[4rem] shadow-xl border border-gray-100 group">
               <div className="flex items-center space-x-4 mb-10">
                  <div className="p-4 bg-emerald-50 text-emerald-600 rounded-2xl shadow-inner group-hover:scale-110 transition-transform"><BarChart3 size={24} /></div>
                  <h3 className="text-xl font-black uppercase tracking-tight">Reach & Analytics</h3>
               </div>
               <p className="text-sm text-gray-500 font-bold leading-relaxed mb-8">
                 ඔබ මෙහි පළ කරන ලිපි Google සෙවුම් යන්ත්‍රයට (SEO) හිතකර ලෙස සකසන නිසා ලොව පුරා සංචාරකයින්ට ඔබගේ ලිපි කියවීමට අවස්ථාව ලැබේ.
               </p>
               <div className="space-y-4">
                 {[
                   { label: "AdSense Approval Ready", icon: <Check size={12} /> },
                   { label: "High CPC Keyword Injection", icon: <Check size={12} /> },
                   { label: "Cross-Platform Synergi", icon: <Check size={12} /> }
                 ].map((item, i) => (
                   <div key={i} className="flex items-center text-[10px] font-black uppercase tracking-widest text-indigo-600">
                     <div className="w-5 h-5 bg-indigo-50 rounded-full flex items-center justify-center mr-3">{item.icon}</div>
                     {item.label}
                   </div>
                 ))}
               </div>
            </div>
            
            <div className="p-10 bg-indigo-600 rounded-[3.5rem] text-white shadow-3xl">
               <h3 className="text-xl font-black mb-4">Revenue Protocol</h3>
               <p className="text-indigo-100 text-[11px] font-medium leading-relaxed mb-8">ඔබේ ලිපියට සංචාරක රක්ෂණ (Insurance) සහ හෝටල් වෙන්කිරීම් (Booking) වැනි වටිනාකමක් සහිත දැන්වීම් ආකර්ෂණය වන පරිදි අපි මෙය පද්ධතියට එක් කරමු.</p>
               <div className="py-4 bg-white/10 rounded-2xl border border-white/20 text-center text-xs font-black uppercase tracking-[0.3em]">
                 Revenue Maximized
               </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
};
