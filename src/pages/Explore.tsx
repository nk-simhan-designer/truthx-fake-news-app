import { TrendingUp, Search, UserCheck, ShieldCheck, Info, Radio } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { cn } from '@/lib/utils';
import { Link } from 'react-router-dom';

const topics = [
  { title: '#AIEthics', posts: '220K', trending: true, category: 'Technology · Trending' },
  { title: '#VerifyReality', posts: '150K', trending: true, category: 'Politics · Trending' },
  { title: 'Zurich Innovation', posts: '98K', trending: false, category: 'Science · Trending' },
  { title: 'Global Trust Summit', posts: '45K', trending: false, category: 'Events · Trending' },
];

export default function Explore() {
  return (
    <div className="flex flex-col min-h-screen bg-[#0A0B0D] text-[#E7E9EA]">
      {/* Search Header */}
      <div className="sticky top-0 z-20 bg-[#0A0B0D]/80 backdrop-blur-md p-3 border-b border-[#2F3336]">
        <div className="relative group">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-[#71767B] group-focus-within:text-[#1D9BF0] transition-colors" />
          <Input 
            placeholder="Search TruthX Intelligence" 
            className="pl-12 h-11 bg-[#202327] border-none rounded-full text-sm placeholder-[#71767B] focus-visible:ring-1 focus-visible:ring-[#1D9BF0]"
          />
        </div>
      </div>

      {/* Hero / Featured Info */}
      <div className="relative aspect-[21/9] bg-[#16181C] overflow-hidden flex items-end">
         <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent z-10" />
         <img 
            src="https://images.unsplash.com/photo-1639322537228-f710d846310a?q=80&w=2000&auto=format&fit=crop" 
            className="w-full h-full object-cover opacity-50 grayscale hover:grayscale-0 transition-all duration-700" 
            alt="Futuristic data"
         />
         <div className="absolute top-4 right-4 z-20">
           <div className="flex items-center gap-2 px-3 py-1 bg-blue-500 rounded-full animate-pulse">
             <Radio className="w-3 h-3 text-white" />
             <span className="text-[10px] font-black text-white uppercase tracking-widest">Live Truth Stream</span>
           </div>
         </div>
         <div className="z-10 p-6 space-y-1 w-full translate-y-2">
           <div className="flex items-center gap-2 text-[#1D9BF0]">
             <ShieldCheck className="w-4 h-4" />
             <span className="text-[10px] font-black uppercase tracking-[0.2em]">Verified Event</span>
           </div>
           <h2 className="text-3xl font-black italic tracking-tighter leading-none mb-4">THE FRONTIER OF REALITY</h2>
         </div>
      </div>

      <div className="p-0">
        {/* Core Tool Entry */}
        <section className="p-4 border-b border-[#2F3336]">
          <Link to="/detector">
            <Card className="relative h-48 rounded-[32px] overflow-hidden border-[#1D9BF0]/30 hover:border-[#1D9BF0] transition-all group shadow-2xl shadow-[#1D9BF0]/5">
               <img 
                 src="https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=1000&auto=format&fit=crop" 
                 className="absolute inset-0 w-full h-full object-cover opacity-60 group-hover:scale-110 transition-transform duration-[2s]" 
                 alt="Cyber Security"
               />
               <div className="absolute inset-0 bg-gradient-to-r from-black via-black/40 to-transparent p-8 flex flex-col justify-center">
                  <div className="flex items-center gap-2 text-[#1D9BF0] mb-2">
                    <ShieldCheck className="w-5 h-5 animate-pulse" />
                    <span className="text-[10px] font-black uppercase tracking-[0.3em]">Quantum Toolset</span>
                  </div>
                  <h3 className="text-3xl font-black italic tracking-tighter text-white leading-none">TRUTH<br/>DETECTOR</h3>
                  <p className="text-[#E7E9EA]/60 text-xs font-bold mt-2 max-w-[180px]">Run real-time heuristic & neural verification on any data point.</p>
               </div>
               <div className="absolute top-4 right-4 h-12 w-12 rounded-full border border-white/10 flex items-center justify-center backdrop-blur-md group-hover:bg-[#1D9BF0] group-hover:border-none transition-all">
                  <TrendingUp className="w-5 h-5 text-white" />
               </div>
            </Card>
          </Link>
        </section>

        {/* Trending Section */}
        <section className="border-b border-[#2F3336]">
          <div className="p-4">
            <h3 className="text-xl font-bold flex items-center gap-2">
              Trends for you
            </h3>
          </div>
          <div className="divide-y divide-[#2F3336]">
            {topics.map((t, i) => (
               <div key={i} className="p-4 hover:bg-[#1D1F23]/40 transition-colors cursor-pointer group relative">
                  <div className="flex justify-between items-start">
                    <p className="text-xs text-[#71767B] font-medium">{t.category}</p>
                    <span className="text-[#71767B] opacity-0 group-hover:opacity-100 transition-opacity">···</span>
                  </div>
                  <h4 className="text-base font-bold mt-0.5">{t.title}</h4>
                  <p className="text-xs text-[#71767B] mt-1">{t.posts} posts</p>
                  {t.trending && (
                     <div className="absolute left-0 top-0 bottom-0 w-1 bg-[#1D9BF0] opacity-0 group-hover:opacity-100 transition-opacity" />
                  )}
               </div>
            ))}
            <button className="w-full p-4 text-left text-sm text-[#1D9BF0] hover:bg-[#1D1F23]/40 transition-colors">
              Show more
            </button>
          </div>
        </section>

        {/* Discovery Zones */}
        <section className="p-4 space-y-4">
          <h3 className="text-xl font-bold flex items-center gap-2">
            Discovery Zones
          </h3>
          <div className="grid grid-cols-2 gap-3">
            {[
              { title: 'Deepfake Lab', img: 'https://images.unsplash.com/photo-1614728263952-84ea206f99b6?q=80&w=1000&auto=format&fit=crop', count: '1.2K Scans/hr' },
              { title: 'Market Logic', img: 'https://images.unsplash.com/photo-1611974714851-eb6077374246?q=80&w=1000&auto=format&fit=crop', count: '840 Checks/hr' },
              { title: 'Geopolitics', img: 'https://images.unsplash.com/photo-1526772662000-3f88f10405ff?q=80&w=1000&auto=format&fit=crop', count: '2.4K Scans/hr' },
              { title: 'Bio-Ethics', img: 'https://images.unsplash.com/photo-1532187863486-3f909811c01e?q=80&w=1000&auto=format&fit=crop', count: '450 Checks/hr' },
            ].map((zone, i) => (
              <div key={i} className="group relative aspect-square rounded-2xl overflow-hidden cursor-pointer border border-[#2F3336]">
                <img 
                  src={zone.img} 
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-110 transition-all duration-700" 
                  alt={zone.title}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent p-4 flex flex-col justify-end">
                   <p className="text-[10px] font-black uppercase text-[#1D9BF0] tracking-widest">{zone.count}</p>
                   <h4 className="text-sm font-black text-white">{zone.title}</h4>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Featured Reliable Content */}
        <section className="p-4 space-y-4">
          <h3 className="text-xl font-bold flex items-center gap-2">
            Reliable Narratives
          </h3>
          <Card className="overflow-hidden bg-[#16181C] border-[#2F3336] rounded-2xl group cursor-pointer transition-all hover:border-[#1D9BF0]/50">
             <div className="aspect-video relative">
               <img 
                 src="https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=1000&auto=format&fit=crop" 
                 className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-500" 
                 alt="Deep space"
               />
               <div className="absolute inset-0 bg-gradient-to-t from-[#16181C] to-transparent" />
             </div>
             <div className="p-5 space-y-3">
               <div className="flex items-center gap-2 text-green-500 font-bold uppercase text-[10px] tracking-widest">
                 <ShieldCheck className="w-4 h-4" />
                 Certified Context
               </div>
               <h4 className="text-xl font-black text-white">Climate Data Reconciliation</h4>
               <p className="text-[#71767B] font-medium text-sm leading-relaxed mb-4">
                 Multiple independent sensor networks have reached consensus on Mediterranean temperature anomalies. Data confirmed by TruthX Science Division.
               </p>
               <div className="flex items-center gap-2 pt-2 border-t border-[#2F3336]">
                 <div className="flex -space-x-2">
                   {[1,2,3].map(i => (
                     <div key={i} className="w-5 h-5 rounded-full border border-[#16181C] bg-[#2F3336]" />
                   ))}
                 </div>
                 <span className="text-[10px] text-[#71767B] font-bold uppercase">8 Verified Sources</span>
               </div>
             </div>
          </Card>
        </section>
      </div>
    </div>
  );
}

