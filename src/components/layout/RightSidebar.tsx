import { Input } from '@/components/ui/input';
import { Search } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

const trends = [
  { topic: 'TruthX 2.0', posts: '124K', category: 'Technology' },
  { topic: '#StopMisinfo', posts: '85K', category: 'Trending' },
  { topic: 'Quantum Computing', posts: '42K', category: 'Science' },
  { topic: 'Deepfake Awareness', posts: '22K', category: 'Security' },
  { topic: 'NextGen AI', posts: '15.2K', category: 'Hiring' },
];

export default function RightSidebar() {
  return (
    <div className="py-2 space-y-4">
      {/* Search Bar */}
      <div className="sticky top-0 bg-[#0A0B0D]/80 backdrop-blur-md pt-1 pb-2 z-10">
        <div className="relative group">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-[#71767B] group-focus-within:text-[#1D9BF0] transition-colors" />
          <Input 
            placeholder="Search TruthX Intelligence" 
            className="pl-12 h-11 bg-[#202327] border-none rounded-full focus-visible:ring-1 focus-visible:ring-[#1D9BF0] text-sm placeholder-[#71767B]"
          />
        </div>
      </div>

      {/* Platform Credibility Card (Bento Style) */}
      <Card className="bg-[#16181C] rounded-[32px] p-6 border border-[#2F3336] shadow-xl shadow-black/20">
        <h2 className="text-sm font-black uppercase tracking-widest text-[#71767B] mb-6">Network Credibility</h2>
        <div className="grid grid-cols-2 gap-4">
          <div className="bg-[#0A0B0D] p-4 rounded-2xl border border-[#2F3336]">
            <span className="text-[10px] text-[#71767B] uppercase font-black tracking-widest">Reliability</span>
            <p className="text-2xl font-black text-green-500 italic tracking-tighter">88.4%</p>
          </div>
          <div className="bg-[#0A0B0D] p-4 rounded-2xl border border-[#2F3336]">
            <span className="text-[10px] text-[#71767B] uppercase font-black tracking-widest">Scanned</span>
            <p className="text-2xl font-black text-white italic tracking-tighter">12.4M</p>
          </div>
        </div>
        <div className="mt-6 h-20 flex items-end gap-1.5 px-2 justify-between">
          {[40, 60, 50, 90, 75, 95, 80, 65].map((h, i) => (
            <div key={i} className="w-full bg-[#1D9BF0] rounded-t-sm opacity-50 group-hover:opacity-100 transition-all duration-500" style={{ height: `${h}%`, opacity: (i + 1) / 10 + 0.2 }}></div>
          ))}
        </div>
        <p className="text-[9px] text-[#71767B] mt-4 text-center font-black uppercase tracking-[0.2em]">Signal Volume (24h)</p>
      </Card>

      {/* Subscribe Card */}
      <Card className="p-6 space-y-3 border border-[#2F3336] bg-[#16181C] rounded-[32px] relative overflow-hidden group">
        <div className="absolute top-0 right-0 w-32 h-32 bg-[#1D9BF0]/10 blur-[60px] rounded-full -mr-16 -mt-16 pointer-events-none" />
        <h2 className="text-xl font-black tracking-tighter text-white italic">PREMIUM ACCESS</h2>
        <p className="text-xs font-bold text-[#71767B] leading-relaxed uppercase">Unlock Quantum AI Verification & Higher Frequency Data Streams.</p>
        <Button className="rounded-2xl font-black h-11 w-full bg-white text-black hover:bg-[#E7E9EA] transition-all uppercase tracking-widest text-xs">Initialize</Button>
      </Card>

      {/* Trends Card */}
      <Card className="border border-[#2F3336] bg-[#16181C] rounded-[32px] overflow-hidden shadow-sm">
        <h2 className="px-6 py-4 text-sm font-black uppercase tracking-widest text-white border-b border-[#2F3336]">Global Trends</h2>
        <div className="flex flex-col">
          {trends.map((trend, i) => (
            <div key={i} className="px-6 py-4 hover:bg-[#0A0B0D]/40 transition-all cursor-pointer group border-b border-[#2F3336]/30 last:border-0 relative">
              <div className="flex justify-between items-center text-[10px] text-[#71767B] font-black uppercase tracking-widest">
                <span>{trend.category}</span>
                <span className="opacity-0 group-hover:opacity-100 transition-opacity">···</span>
              </div>
              <p className="font-black text-[#E7E9EA] mt-1 text-base tracking-tight">{trend.topic}</p>
              <p className="text-xs font-bold text-[#71767B] mt-0.5">{trend.posts} posts</p>
            </div>
          ))}
        </div>
        <Button variant="ghost" className="w-full text-[#1D9BF0] justify-start px-6 h-14 rounded-none hover:bg-[#0A0B0D]/40 font-black uppercase tracking-widest text-[10px]">
          Show more
        </Button>
      </Card>

      {/* Who to follow */}
      <Card className="border border-[#2F3336] bg-[#16181C] rounded-[32px] overflow-hidden">
        <h2 className="px-6 py-4 text-sm font-black uppercase tracking-widest text-white border-b border-[#2F3336]">Verify Connections</h2>
        <div className="flex flex-col">
          {[
            { name: 'FactCheck.org', username: 'factcheckorg', initials: 'FC' },
            { name: 'TruthX Lab', username: 'truthx_lab', initials: 'TX' }
          ].map((node, i) => (
            <div key={i} className="px-6 py-4 flex items-center gap-3 hover:bg-[#0A0B0D]/40 transition-colors cursor-pointer border-b border-[#2F3336]/30 last:border-0">
              <div className="w-10 h-10 bg-[#1D9BF0]/10 border border-[#1D9BF0]/20 rounded-full flex items-center justify-center font-black text-[#1D9BF0] text-sm italic">{node.initials}</div>
              <div className="flex-grow overflow-hidden">
                <p className="font-black text-sm leading-tight text-white truncate">{node.name}</p>
                <p className="text-[#71767B] font-bold text-xs leading-tight uppercase tracking-tighter truncate">@{node.username}</p>
              </div>
              <Button size="sm" className="rounded-2xl font-black bg-white text-black hover:bg-[#E7E9EA] h-8 px-4 text-[10px] uppercase tracking-widest">Follow</Button>
            </div>
          ))}
        </div>
        <Button variant="ghost" className="w-full text-[#1D9BF0] justify-start px-6 h-14 rounded-none hover:bg-[#0A0B0D]/40 font-black uppercase tracking-widest text-[10px]">
          Show more
        </Button>
      </Card>
      
      {/* Small Legal */}
      <div className="px-4 py-2 flex flex-wrap gap-x-3 gap-y-1">
         {['Terms of Service', 'Privacy Policy', 'Cookie Policy', 'Accessibility', 'Ads info', 'More'].map((item, i) => (
           <span key={i} className="text-[10px] font-bold text-[#71767B] hover:underline cursor-pointer">{item}</span>
         ))}
         <span className="text-[10px] font-bold text-[#71767B]">© 2026 TruthX Corp.</span>
      </div>
    </div>
  );
}
