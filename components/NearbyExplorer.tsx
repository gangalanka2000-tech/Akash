
import React, { useState } from 'react';
import { MapPin, Utensils, Landmark, Search, Loader2, Navigation, ExternalLink } from 'lucide-react';
import { getNearbyGems } from '../services/gemini';

export const NearbyExplorer: React.FC<{ location: string }> = ({ location }) => {
  const [activeType, setActiveType] = useState<'restaurants' | 'banks'>('restaurants');
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  const fetchNearby = async (type: typeof activeType) => {
    setLoading(true);
    setActiveType(type);
    const result = await getNearbyGems(location, type);
    setData(result);
    setLoading(false);
  };

  return (
    <div className="bg-white p-8 md:p-12 rounded-[3.5rem] border border-gray-100 shadow-xl mt-20">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-8 mb-12">
        <div>
          <h3 className="text-3xl font-black text-gray-900 tracking-tight flex items-center">
            <Navigation className="text-sky-500 mr-4" />
            Ground Intelligence
          </h3>
          <p className="text-gray-400 font-bold uppercase tracking-widest text-[10px] mt-2">Verified Satellite Grounding for {location}</p>
        </div>
        
        <div className="flex bg-gray-100 p-1.5 rounded-2xl">
          <button 
            onClick={() => fetchNearby('restaurants')}
            className={`flex items-center space-x-2 px-6 py-3 rounded-xl text-[10px] font-black transition-all ${activeType === 'restaurants' ? 'bg-white text-indigo-600 shadow-sm' : 'text-gray-400 hover:text-gray-600'}`}
          >
            <Utensils size={14} /> <span>Dine</span>
          </button>
          <button 
            onClick={() => fetchNearby('banks')}
            className={`flex items-center space-x-2 px-6 py-3 rounded-xl text-[10px] font-black transition-all ${activeType === 'banks' ? 'bg-white text-indigo-600 shadow-sm' : 'text-gray-400 hover:text-gray-600'}`}
          >
            <Landmark size={14} /> <span>Banks</span>
          </button>
        </div>
      </div>

      {!data && !loading ? (
        <div className="py-20 text-center border-2 border-dashed border-gray-100 rounded-[2.5rem]">
          <Search className="mx-auto text-gray-200 mb-6" size={48} />
          <p className="text-gray-400 font-bold mb-8">Ready to scan the terrain for {activeType}?</p>
          <button 
            onClick={() => fetchNearby(activeType)}
            className="px-10 py-4 bg-gray-900 text-white rounded-2xl font-black uppercase tracking-widest text-[10px] hover:bg-sky-500 transition-all"
          >
            Initiate Ground Scan
          </button>
        </div>
      ) : loading ? (
        <div className="py-24 text-center">
          <Loader2 className="animate-spin mx-auto text-indigo-600 mb-6" size={48} />
          <p className="text-indigo-600 font-black uppercase tracking-widest text-[10px] animate-pulse">Accessing Maps Grounding Intelligence...</p>
        </div>
      ) : (
        <div className="flex flex-col gap-6 animate-in fade-in slide-in-from-top-4">
           <div className="prose max-w-none bg-gray-50 p-10 rounded-[2.5rem] whitespace-pre-line text-gray-600 font-medium leading-relaxed">
             {data.text}
           </div>
           
           {/* Fix: Displaying grounding links as required by guidelines */}
           {data.places && data.places.length > 0 && (
             <div className="bg-indigo-50/50 p-8 rounded-[2.5rem] border border-indigo-100">
               <p className="text-[10px] font-black uppercase tracking-widest text-indigo-600 mb-4 flex items-center">
                 <MapPin size={12} className="mr-2" /> Verified Place Links
               </p>
               <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                 {data.places.map((place: any, i: number) => (
                   place.maps && (
                     <a 
                       key={i} 
                       href={place.maps.uri} 
                       target="_blank" 
                       rel="noopener noreferrer"
                       className="flex items-center justify-between px-5 py-3 bg-white border border-indigo-100 rounded-xl hover:shadow-md hover:border-indigo-300 transition-all group"
                     >
                       <span className="text-xs font-bold text-gray-700 truncate">{place.maps.title}</span>
                       <ExternalLink size={14} className="text-indigo-400 group-hover:translate-x-1 transition-transform" />
                     </a>
                   )
                 ))}
               </div>
             </div>
           )}
        </div>
      )}
    </div>
  );
};
