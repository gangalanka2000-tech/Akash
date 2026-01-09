
import React, { useState } from 'react';
import { 
  Compass, Facebook, Instagram, Twitter, Mail, MapPin, Globe, 
  ShieldCheck, Scale, FileText, ListTree, ShieldAlert, Fingerprint, 
  Info, Phone, Send, Loader2, CheckCircle, Sparkles, RefreshCw
} from 'lucide-react';

interface FooterProps {
  onNavigate: (page: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setSubscribed(true);
    setEmail('');
    setTimeout(() => setSubscribed(false), 5000);
  };

  return (
    <footer className="bg-gray-950 text-white pt-24 pb-12 border-t border-white/5 relative overflow-hidden">
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-indigo-500/5 blur-[150px] -z-10 rounded-full"></div>
      
      <div className="max-w-7xl mx-auto px-4">
        
        {/* Mobile-Friendly Newsletter */}
        <div className="mb-20 bg-indigo-600/10 p-8 md:p-16 rounded-[3.5rem] border border-white/5 flex flex-col lg:flex-row items-center justify-between gap-10">
           <div className="text-center lg:text-left">
              <h3 className="text-3xl md:text-5xl font-black tracking-tighter mb-4">The <span className="text-indigo-500">Intelligence Grid.</span></h3>
              <p className="text-gray-400 text-sm md:text-lg font-medium">Subscribe to receive surgical travel intelligence directly to your inbox.</p>
           </div>
           <div className="w-full max-w-md">
              {subscribed ? (
                <div className="bg-emerald-500 text-white p-5 rounded-2xl flex items-center justify-center space-x-3 animate-in zoom-in">
                   <CheckCircle size={20} />
                   <span className="font-black uppercase tracking-widest text-[10px]">Transmission Accepted</span>
                </div>
              ) : (
                <form onSubmit={handleSubscribe} className="flex flex-col md:flex-row gap-3">
                   <input 
                    type="email" 
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Your secure email"
                    className="flex-grow px-6 py-4 bg-white/5 border border-white/10 rounded-2xl outline-none focus:ring-4 focus:ring-indigo-500/20 font-bold"
                   />
                   <button className="px-10 py-4 bg-indigo-600 text-white rounded-2xl font-black uppercase tracking-widest text-[10px] shadow-2xl hover:bg-sky-500 transition-all">
                     Join Now
                   </button>
                </form>
              )}
           </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 mb-20">
          <div className="space-y-8">
            <div className="flex items-center cursor-pointer" onClick={() => onNavigate('home')}>
              <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center text-white mr-3">
                <Compass size={22} />
              </div>
              <span className="text-2xl font-black tracking-tighter">Wander<span className="text-indigo-600">Luxe</span></span>
            </div>
            <p className="text-gray-400 text-xs leading-relaxed font-medium">
              Sri Lanka's premier AI-powered travel intelligence platform. Powered by Gemini 3.0.
            </p>
            <div className="flex space-x-4 text-gray-500">
              <Facebook size={18} className="hover:text-indigo-500 cursor-pointer" />
              <Instagram size={18} className="hover:text-indigo-500 cursor-pointer" />
              <Twitter size={18} className="hover:text-indigo-500 cursor-pointer" />
            </div>
          </div>

          <div>
            <h3 className="text-[10px] font-black uppercase tracking-[0.4em] text-indigo-500 mb-8">Navigation</h3>
            <ul className="space-y-4 text-gray-400 font-bold text-xs">
              {['Home', 'Destinations', 'Gallery', 'Blog', 'Tools'].map(item => (
                <li key={item}><button onClick={() => onNavigate(item.toLowerCase())} className="hover:text-white transition-colors">{item}</button></li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-[10px] font-black uppercase tracking-[0.4em] text-emerald-500 mb-8">Support</h3>
            <ul className="space-y-4 text-gray-400 font-bold text-xs">
              {['About', 'Contact', 'Privacy', 'Terms'].map(item => (
                <li key={item}><button onClick={() => onNavigate(item.toLowerCase())} className="hover:text-white transition-colors">{item}</button></li>
              ))}
              <li><button onClick={() => onNavigate('changelog')} className="hover:text-white transition-colors flex items-center"><RefreshCw size={12} className="mr-2" /> Version History</button></li>
            </ul>
          </div>

          <div>
            <h3 className="text-[10px] font-black uppercase tracking-[0.4em] text-sky-500 mb-8">Photo Disclosure</h3>
            <div className="p-5 bg-white/5 rounded-2xl border border-white/5">
               <p className="text-[10px] text-gray-400 leading-relaxed font-medium italic">
                 High-resolution visual assets are used for illustration. Copyright and ownership belong to their respective creators.
               </p>
            </div>
          </div>
        </div>

        <div className="border-t border-white/5 pt-10 flex flex-col md:flex-row justify-between items-center gap-6 text-[9px] font-black text-gray-500 uppercase tracking-[0.3em]">
          <p>© 2026 WanderLuxe Sri Lanka. All Rights Reserved.</p>
          <div className="flex items-center space-x-6">
            <span className="flex items-center"><MapPin size={12} className="mr-2 text-indigo-500" /> Colombo, LK</span>
            <span className="flex items-center"><Globe size={12} className="mr-2 text-emerald-500" /> Grid v3.6.0</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
