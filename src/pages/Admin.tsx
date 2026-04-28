import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer, 
  AreaChart, 
  Area 
} from 'recharts';
import { ShieldAlert, Users, TrendingUp, Filter, Download } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';

const trendData = [
  { name: 'Mon', value: 400 },
  { name: 'Tue', value: 300 },
  { name: 'Wed', value: 600 },
  { name: 'Thu', value: 800 },
  { name: 'Fri', value: 500 },
  { name: 'Sat', value: 900 },
  { name: 'Sun', value: 1200 },
];

const riskData = [
  { name: 'Jan', real: 85, fake: 15 },
  { name: 'Feb', real: 80, fake: 20 },
  { name: 'Mar', real: 75, fake: 25 },
  { name: 'Apr', real: 90, fake: 10 },
  { name: 'May', real: 82, fake: 18 },
  { name: 'Jun', real: 88, fake: 12 },
];

export default function Admin() {
  return (
    <div className="flex flex-col min-h-screen bg-[#0A0B0D] text-[#E7E9EA]">
      <div className="sticky top-0 z-20 bg-[#0A0B0D]/80 backdrop-blur-md border-b border-[#2F3336] p-4 flex justify-between items-center">
        <h1 className="text-xl font-black tracking-tight">ADMIN INSIGHTS</h1>
        <div className="flex gap-2">
           <Button variant="outline" size="sm" className="rounded-full border-[#2F3336] hover:bg-[#1D1F23]/40 font-bold text-xs">
             <Filter className="w-3 h-3 mr-2" />
             Filter
           </Button>
           <Button size="sm" className="rounded-full bg-[#1D9BF0] hover:bg-[#1a8cd8] font-bold text-xs text-white">
             <Download className="w-3 h-3 mr-2" />
             Export
           </Button>
        </div>
      </div>

      <div className="p-6 space-y-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
           <StatCard label="Total Scanned" value="1.2M" trend="+12%" icon={<TrendingUp className="text-[#1D9BF0]" />} />
           <StatCard label="Flagged High Risk" value="14.5K" trend="+5.2%" icon={<ShieldAlert className="text-red-500" />} />
           <StatCard label="Active Notes" value="3,842" trend="+14.8%" icon={<Users className="text-blue-500" />} />
        </div>

        <Card className="border-[#2F3336] bg-[#16181C] rounded-[32px] overflow-hidden">
          <CardHeader className="bg-[#1D1F23]/20 border-b border-[#2F3336]">
            <CardTitle className="text-sm font-black uppercase tracking-widest text-[#71767B]">Misinformation Spread Trend</CardTitle>
          </CardHeader>
          <CardContent className="h-[320px] pt-8 pr-6">
             <ResponsiveContainer width="100%" height="100%">
               <AreaChart data={trendData}>
                 <defs>
                   <linearGradient id="colorVal" x1="0" y1="0" x2="0" y2="1">
                     <stop offset="5%" stopColor="#1D9BF0" stopOpacity={0.2}/>
                     <stop offset="95%" stopColor="#1D9BF0" stopOpacity={0}/>
                   </linearGradient>
                 </defs>
                 <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#2F3336" />
                 <XAxis dataKey="name" fontSize={11} tickLine={false} axisLine={false} tick={{ fill: '#71767B' }} />
                 <YAxis fontSize={11} tickLine={false} axisLine={false} tick={{ fill: '#71767B' }} />
                 <Tooltip 
                    contentStyle={{ backgroundColor: '#16181C', border: '1px solid #2F3336', borderRadius: '16px', boxShadow: '0 20px 25px -5px rgb(0 0 0 / 0.5)' }}
                    itemStyle={{ color: '#E7E9EA' }}
                 />
                 <Area type="monotone" dataKey="value" stroke="#1D9BF0" fillOpacity={1} fill="url(#colorVal)" strokeWidth={4} />
               </AreaChart>
             </ResponsiveContainer>
          </CardContent>
        </Card>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
           <Card className="bg-[#16181C] border-[#2F3336] rounded-[32px] p-6">
             <div className="flex items-center justify-between mb-8 px-2">
               <h4 className="text-sm font-black uppercase tracking-widest text-[#71767B]">Network Trust Ratio</h4>
               <div className="flex gap-4">
                 <div className="flex items-center gap-1.5"><div className="w-2 h-2 rounded-full bg-[#10b981]"/><span className="text-[10px] font-bold text-[#71767B]">REAL</span></div>
                 <div className="flex items-center gap-1.5"><div className="w-2 h-2 rounded-full bg-[#ef4444]"/><span className="text-[10px] font-bold text-[#71767B]">FAKE</span></div>
               </div>
             </div>
             <div className="h-[240px]">
               <ResponsiveContainer width="100%" height="100%">
                 <LineChart data={riskData}>
                   <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#2F3336" opacity={0.5} />
                   <XAxis dataKey="name" fontSize={10} axisLine={false} tickLine={false} tick={{ fill: '#71767B' }} />
                   <YAxis fontSize={10} axisLine={false} tickLine={false} tick={{ fill: '#71767B' }} />
                   <Tooltip 
                     contentStyle={{ backgroundColor: '#16181C', border: '1px solid #2F3336', borderRadius: '12px' }}
                   />
                   <Line type="monotone" dataKey="real" stroke="#10b981" strokeWidth={3} dot={{ r: 0 }} activeDot={{ r: 6, strokeWidth: 0 }} />
                   <Line type="monotone" dataKey="fake" stroke="#ef4444" strokeWidth={3} dot={{ r: 0 }} activeDot={{ r: 6, strokeWidth: 0 }} />
                 </LineChart>
               </ResponsiveContainer>
             </div>
           </Card>

           <Card className="bg-[#16181C] border-[#2F3336] rounded-[32px] p-6">
             <div className="flex items-center justify-between mb-8 px-2">
               <h4 className="text-sm font-black uppercase tracking-widest text-[#71767B]">Recent Anomalies</h4>
               <Badge className="bg-red-500/10 text-red-500 border-red-500/20 text-[9px] font-black tracking-widest uppercase">Live Pulse</Badge>
             </div>
             <div className="space-y-4">
                <AnomalyItem label="Coordination Attack" severity="High" time="12m ago" />
                <AnomalyItem label="Deepfake Spike" severity="Medium" time="45m ago" />
                <AnomalyItem label="Siphoned Narrative" severity="Low" time="2h ago" />
                <AnomalyItem label="Bypass Attempt" severity="Medium" time="3h ago" />
             </div>
           </Card>
        </div>
      </div>
    </div>
  );
}

function StatCard({ label, value, trend, icon }: { label: string, value: string, trend: string, icon: React.ReactNode }) {
  return (
    <Card className="p-6 space-y-4 glass border-[#2F3336] rounded-3xl group hover:border-[#1D9BF0]/40 transition-all cursor-default">
      <div className="flex justify-between items-start">
        <span className="text-[10px] font-black uppercase tracking-[0.2em] text-[#71767B]">{label}</span>
        <div className="p-2 bg-[#0A0B0D] rounded-xl border border-[#2F3336] group-hover:scale-110 transition-transform">
          {icon}
        </div>
      </div>
      <div className="flex items-baseline justify-between">
        <span className="text-3xl font-black italic tracking-tighter">{value}</span>
        <span className="text-[10px] font-black text-green-500 bg-green-500/10 px-2.5 py-1 rounded-full uppercase tracking-tighter">{trend}</span>
      </div>
    </Card>
  );
}

function AnomalyItem({ label, severity, time }: { label: string, severity: string, time: string }) {
  const color = severity === 'High' ? 'text-red-500' : severity === 'Medium' ? 'text-orange-500' : 'text-blue-500';
  const bgColor = severity === 'High' ? 'bg-red-500/5' : severity === 'Medium' ? 'bg-orange-500/5' : 'bg-blue-500/5';
  const borderColor = severity === 'High' ? 'border-red-500/10' : severity === 'Medium' ? 'border-orange-500/10' : 'border-blue-500/10';

  return (
    <div className={cn("flex items-center justify-between p-4 rounded-2xl border transition-all hover:bg-[#1D1F23]/20 cursor-pointer", bgColor, borderColor)}>
      <div className="flex items-center gap-3">
        <div className={cn("w-2 h-2 rounded-full animate-pulse", severity === 'High' ? 'bg-red-500' : severity === 'Medium' ? 'bg-orange-500' : 'bg-blue-500')} />
        <span className="font-black text-xs uppercase tracking-tight text-white">{label}</span>
      </div>
      <div className="flex gap-4 items-center">
         <span className={cn("text-[9px] font-black uppercase tracking-widest", color)}>{severity}</span>
         <span className="text-[10px] text-[#71767B] font-bold">{time}</span>
      </div>
    </div>
  );
}

