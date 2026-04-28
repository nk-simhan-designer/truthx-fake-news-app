import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { ShieldCheck, Search, Info, CheckCircle2, AlertTriangle, ExternalLink, BarChart, TrendingUp, PieChart as PieChartIcon } from 'lucide-react';
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { 
  ResponsiveContainer, 
  BarChart as RechartsBarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  Tooltip, 
  PieChart, 
  Pie, 
  Cell 
} from 'recharts';
import { motion, AnimatePresence } from 'framer-motion';

const data = [
  { name: 'Fact-Checked', value: 45, color: '#10b981' },
  { name: 'Questionable', value: 30, color: '#f59e0b' },
  { name: 'Disinformation', value: 15, color: '#ef4444' },
  { name: 'Unverified', value: 10, color: '#6b7280' },
];

const sourceTrust = [
  { name: 'Reuters', score: 98 },
  { name: 'AP News', score: 96 },
  { name: 'BBC', score: 92 },
  { name: 'NY Times', score: 88 },
  { name: 'Fox News', score: 65 },
];

export default function Detector() {
  const [input, setInput] = useState('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [result, setResult] = useState<any>(null);

  const handleAnalyze = () => {
    if (!input.trim()) return;
    setIsAnalyzing(true);
    setResult(null);

    // Mock analysis delay
    setTimeout(() => {
      setIsAnalyzing(false);
      setResult({
        score: 18, 
        label: 'Potentially Misleading',
        reasoning: 'The claim uses highly sensationalist language and lacks primary source attribution. Similar narratives have been flagged as disinformation by independent fact-checkers.',
        bias: 75,
        clickbait: 88,
        sources: [
          { name: 'Politifact', status: 'Debunked', url: '#' },
          { name: 'Snopes', status: 'Unproven', url: '#' }
        ]
      });
    }, 2500);
  };

  return (
    <div className="flex flex-col min-h-screen bg-[#0A0B0D] text-[#E7E9EA]">
      <div className="sticky top-0 z-20 bg-[#0A0B0D]/80 backdrop-blur-md border-b border-[#2F3336] p-4 flex items-center justify-between">
        <h1 className="text-xl font-black tracking-tight">TRUTH DETECTOR</h1>
        <Badge className="bg-[#1D9BF0]/10 text-[#1D9BF0] border-[#1D9BF0]/20 font-bold uppercase tracking-widest text-[9px]">v4.0.2-Beta</Badge>
      </div>

      <div className="p-6 space-y-10">
        {/* Intro Section */}
        <section className="relative overflow-hidden rounded-[32px] bg-[#16181C] border border-[#2F3336] p-8">
          {/* Decorative Neural Elements */}
          <div className="absolute inset-0 pointer-events-none opacity-20">
             <svg className="w-full h-full" viewBox="0 0 800 400" xmlns="http://www.w3.org/2000/svg">
                <path d="M0 100 Q 200 150 400 100 T 800 100" stroke="#1D9BF0" strokeWidth="0.5" fill="none" />
                <path d="M0 200 Q 200 250 400 200 T 800 200" stroke="#1D9BF0" strokeWidth="0.5" fill="none" />
                <path d="M0 300 Q 200 350 400 300 T 800 300" stroke="#1D9BF0" strokeWidth="0.5" fill="none" />
                <circle cx="200" cy="125" r="2" fill="#1D9BF0" className="animate-pulse" />
                <circle cx="600" cy="225" r="2" fill="#1D9BF0" className="animate-pulse" style={{ animationDelay: '1s' }} />
                <circle cx="400" cy="325" r="2" fill="#1D9BF0" className="animate-pulse" style={{ animationDelay: '0.5s' }} />
             </svg>
          </div>
          <div className="absolute top-0 right-0 w-1/2 h-full opacity-10 pointer-events-none">
             <div className="absolute inset-0 bg-gradient-to-l from-[#1D9BF0] to-transparent" />
             <div className="h-full w-full bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-white/20 via-transparent to-transparent" />
          </div>
          
          <div className="relative z-10 space-y-6">
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-[#1D9BF0] mb-2">
                <ShieldCheck className="w-5 h-5" />
                <span className="text-[10px] font-black uppercase tracking-[0.3em]">Quantum-AI Validator</span>
              </div>
              <h2 className="text-4xl font-black tracking-tighter leading-[0.9]">CRYSTAL CLEAR <br/> <span className="text-[#1D9BF0] italic">VERIFICATION</span></h2>
              <p className="text-[#71767B] font-medium max-w-sm leading-relaxed">Paste headlines, articles, or social threads to expose hidden manipulation patterns.</p>
            </div>
            
            <div className="space-y-4">
              <Textarea 
                placeholder="Drop content for deep-frequency analysis..." 
                className="min-h-[160px] text-base bg-[#0A0B0D] border-[#2F3336] rounded-2xl focus:border-[#1D9BF0] transition-all placeholder-[#71767B] py-4 px-5 leading-relaxed"
                value={input}
                onChange={(e) => setInput(e.target.value)}
              />
              <div className="flex gap-3">
                <Button 
                  onClick={handleAnalyze} 
                  className="flex-grow h-14 text-lg font-black rounded-2xl bg-[#1D9BF0] hover:bg-[#1a8cd8] text-white shadow-xl shadow-[#1D9BF0]/10 group"
                  disabled={isAnalyzing || !input.trim()}
                >
                  {isAnalyzing ? (
                    <span className="flex items-center gap-2 animate-pulse">
                      VALDIATING NEURAL WEIGHTS...
                    </span>
                  ) : (
                    <>
                      RUN ANALYSIS
                      <ShieldCheck className="ml-2 w-5 h-5 group-hover:scale-110 transition-transform" />
                    </>
                  )}
                </Button>
                <Button variant="outline" className="h-14 w-14 p-0 rounded-2xl border-[#2F3336] hover:bg-[#202327]">
                  <Search className="w-5 h-5 text-[#71767B]" />
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Results Section */}
        <AnimatePresence>
          {result && (
            <motion.section 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="grid grid-cols-1 md:grid-cols-2 gap-6"
            >
              <Card className="md:col-span-2 border-red-500/20 bg-red-500/5 overflow-hidden rounded-[32px] p-8 border-2">
                <div className="flex justify-between items-start mb-6">
                  <div>
                    <h3 className="text-3xl text-red-500 font-black italic tracking-tighter">THREAT DETECTED</h3>
                    <p className="text-[#71767B] font-bold text-xs uppercase tracking-widest mt-1">Reliability Index: {result.score}.00</p>
                  </div>
                  <div className="h-16 w-16 rounded-full border-4 border-red-500 flex items-center justify-center text-red-500 font-black text-xl">
                    {result.score}%
                  </div>
                </div>

                <div className="p-6 bg-[#0A0B0D]/60 rounded-2xl border border-red-500/20 mb-8 backdrop-blur-sm relative overflow-hidden">
                  <div className="absolute top-0 right-4 h-full flex flex-col justify-center space-y-1 opacity-20 pointer-events-none">
                     {[...Array(10)].map((_, i) => (
                       <div key={i} className={cn("h-[2px] bg-red-400 Transition-all", i < 4 ? "w-12" : "w-8")} />
                     ))}
                  </div>
                  <div className="flex items-center gap-2 mb-3 text-red-400">
                    <AlertTriangle className="w-4 h-4" />
                    <span className="text-[10px] font-black uppercase tracking-widest">Reasoning Engine v4.0</span>
                  </div>
                  <p className="text-lg font-bold leading-relaxed text-[#E7E9EA] relative z-10">"{result.reasoning}"</p>
                </div>
                
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-6">
                  {[
                    { label: 'Bias', val: result.bias, color: 'text-red-400' },
                    { label: 'Clickbait', val: result.clickbait, color: 'text-red-400' },
                    { label: 'Authenticity', val: result.score, color: 'text-red-500 font-black' },
                    { label: 'Node Sync', val: '99.8%', color: 'text-green-500 font-mono tracking-tighter' },
                  ].map((stat, i) => (
                    <div key={i} className="bg-[#0A0B0D] p-5 rounded-2xl border border-[#2F3336] text-center">
                      <p className="text-[10px] text-[#71767B] uppercase font-black tracking-widest mb-2">{stat.label}</p>
                      <p className={cn("text-2xl font-bold", stat.color)}>{stat.val}{typeof stat.val === 'number' && i < 3 && '%'}</p>
                    </div>
                  ))}
                </div>

                <div className="flex flex-wrap gap-2">
                   {['Metadata: Spoof detected', 'Signature: X-TRUTH-404', 'Origin: Bot-Network-Node-7'].map((tag, i) => (
                     <div key={i} className="text-[8px] font-mono px-2 py-1 bg-red-500/10 text-red-400/80 rounded border border-red-500/10 uppercase">
                       {tag}
                     </div>
                   ))}
                </div>
              </Card>

              {/* Related Sources */}
              <Card className="bg-[#16181C] border-[#2F3336] rounded-[32px] p-6">
                <div className="flex items-center gap-2 mb-6">
                  <Info className="w-5 h-5 text-[#1D9BF0]" />
                  <h4 className="text-lg font-black tracking-tight">FACT-CHECK REPOSITORIES</h4>
                </div>
                <div className="space-y-3">
                  {result.sources.map((src: any, i: number) => (
                    <div key={i} className="flex items-center justify-between p-4 bg-[#0A0B0D] rounded-2xl border border-[#2F3336] hover:border-[#1D9BF0]/50 group transition-all cursor-pointer">
                      <div className="flex items-center gap-3">
                         <div className="w-10 h-10 rounded-xl bg-[#202327] flex items-center justify-center font-black text-xs">
                           {src.name[0]}
                         </div>
                         <div>
                           <p className="font-bold text-sm">{src.name}</p>
                           <p className="text-[10px] font-black uppercase text-red-500">{src.status}</p>
                         </div>
                      </div>
                      <ExternalLink className="w-4 h-4 text-[#71767B] group-hover:text-white transition-colors" />
                    </div>
                  ))}
                </div>
              </Card>

              {/* Bias Analysis Chart */}
              <Card className="bg-[#16181C] border-[#2F3336] rounded-[32px] p-6">
                <div className="flex items-center gap-2 mb-6">
                  <BarChart className="w-5 h-5 text-[#1D9BF0]" />
                  <h4 className="text-lg font-black tracking-tight">SENSITIVITY ANALYSIS</h4>
                </div>
                <div className="h-[180px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <RechartsBarChart data={sourceTrust}>
                      <XAxis dataKey="name" fontSize={10} tickLine={false} axisLine={false} tick={{ fill: '#71767B' }} />
                      <Bar dataKey="score" fill="#1D9BF0" radius={[6, 6, 0, 0]} />
                    </RechartsBarChart>
                  </ResponsiveContainer>
                </div>
              </Card>
            </motion.section>
          )}
        </AnimatePresence>

        {/* Global Statistics Section (When no result) */}
        {!result && !isAnalyzing && (
          <div className="space-y-8">
            <div className="flex items-center justify-between">
              <h3 className="text-2xl font-black italic tracking-tighter flex items-center gap-3">
                <TrendingUp className="w-6 h-6 text-[#1D9BF0]" />
                NETWORK GLOBAL VITALS
              </h3>
              <Badge variant="outline" className="border-[#2F3336] text-[#71767B]">Real-time Updates</Badge>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card className="p-8 bg-[#16181C] border-[#2F3336] rounded-[32px] flex flex-col items-center justify-center">
                <div className="h-[240px] w-full relative">
                   <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={data}
                        cx="50%"
                        cy="50%"
                        innerRadius={70}
                        outerRadius={95}
                        paddingAngle={8}
                        dataKey="value"
                        stroke="none"
                      >
                        {data.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Pie>
                      <Tooltip 
                        contentStyle={{ backgroundColor: '#16181C', border: '1px solid #2F3336', borderRadius: '12px' }}
                        itemStyle={{ color: '#E7E9EA' }}
                      />
                    </PieChart>
                  </ResponsiveContainer>
                  <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                    <p className="text-3xl font-black italic tracking-tighter">DATA</p>
                    <p className="text-[10px] font-black uppercase text-[#71767B] tracking-widest">Global Mix</p>
                  </div>
                </div>
                <div className="flex flex-wrap justify-center gap-6 mt-6">
                  {data.map((item, i) => (
                    <div key={i} className="flex items-center gap-2">
                      <div className="w-2 h-2 rounded-full" style={{ backgroundColor: item.color }} />
                      <span className="text-[10px] font-black uppercase tracking-widest text-[#71767B]">{item.name}</span>
                    </div>
                  ))}
                </div>
              </Card>

              <div className="space-y-6">
                <Card className="p-8 bg-[#1D9BF0]/5 border-[#1D9BF0]/20 rounded-[32px] relative overflow-hidden group">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-[#1D9BF0]/10 rounded-full blur-3xl -mr-16 -mt-16" />
                  <div className="relative z-10">
                    <div className="flex items-center justify-between mb-4">
                      <p className="font-black text-sm text-[#1D9BF0] uppercase tracking-widest">Fact Checks Today</p>
                      <BarChart className="w-6 h-6 text-[#1D9BF0]" />
                    </div>
                    <div className="flex items-baseline gap-2">
                       <p className="text-5xl font-black italic tracking-tighter">12,402</p>
                       <span className="text-green-500 text-xs font-bold font-mono">↑ 14%</span>
                    </div>
                  </div>
                </Card>
                <Card className="p-8 bg-orange-500/5 border-orange-500/20 rounded-[32px] relative overflow-hidden group">
                  <div className="absolute bottom-0 right-0 w-32 h-32 bg-orange-500/10 rounded-full blur-3xl -mr-16 -mb-16" />
                  <div className="relative z-10">
                    <div className="flex items-center justify-between mb-4">
                      <p className="font-black text-sm text-orange-500 uppercase tracking-widest">Deepfake Scans</p>
                      <ShieldCheck className="w-6 h-6 text-orange-500" />
                    </div>
                    <div className="flex items-baseline gap-2">
                      <p className="text-5xl font-black italic tracking-tighter">842</p>
                      <span className="text-red-500 text-xs font-bold font-mono">↑ 2.4%</span>
                    </div>
                  </div>
                </Card>
              </div>
            </div>
          </div>
        )}

        {/* Loading State */}
        {isAnalyzing && (
          <div className="flex flex-col items-center justify-center py-32 gap-6 bg-[#16181C] rounded-[32px] border border-[#2F3336] relative overflow-hidden">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-[#1D9BF0]/5 via-transparent to-transparent" />
            <div className="relative">
              <div className="w-24 h-24 border-4 border-[#1D9BF0]/10 rounded-full" />
              <div className="absolute top-0 left-0 w-24 h-24 border-4 border-[#1D9BF0] border-t-transparent rounded-full animate-spin" />
              <ShieldCheck className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 text-[#1D9BF0]" />
            </div>
            <div className="text-center space-y-2 z-10">
              <h3 className="text-2xl font-black italic tracking-tighter animate-pulse">VALDIATING KNOWLEDGE GRAPH...</h3>
              <p className="text-[#71767B] text-sm font-medium">TruthX nodes are cross-referencing global data pools.</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

