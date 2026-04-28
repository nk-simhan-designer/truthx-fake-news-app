import React, { useState } from 'react';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { Github, Mail, ShieldCheck, ArrowLeft } from 'lucide-react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

export default function Auth() {
  const [params] = useSearchParams();
  const mode = params.get('mode') || 'login';
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(false);

  const handleAuth = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      navigate('/');
    }, 1500);
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-6 bg-[#0A0B0D] text-[#E7E9EA] relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-0 left-0 w-full h-full -z-10 flex flex-wrap opacity-[0.03] pointer-events-none">
        {Array.from({ length: 40 }).map((_, i) => (
          <ShieldCheck key={i} className="w-24 h-24 text-[#1D9BF0] -rotate-12 m-8" />
        ))}
      </div>
      
      {/* Background Glows */}
      <div className="absolute top-[-10%] right-[-10%] w-[50%] h-[50%] bg-[#1D9BF0]/10 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute bottom-[-10%] left-[-10%] w-[50%] h-[50%] bg-blue-500/5 blur-[120px] rounded-full pointer-events-none" />

      <Link to="/landing" className="absolute top-8 left-8 flex items-center gap-2 font-bold text-[#71767B] hover:text-[#1D9BF0] transition-colors group">
        <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
        Back to Landing
      </Link>

      <Card className="w-full max-w-md border-[#2F3336] shadow-2xl rounded-[32px] overflow-hidden glass z-10 p-2">
        <CardHeader className="text-center pt-8">
          <div className="mx-auto w-14 h-14 bg-white rounded-2xl flex items-center justify-center font-black text-black text-3xl mb-6 shadow-xl shadow-white/10">X</div>
          <CardTitle className="text-4xl font-black tracking-tighter text-glow italic">
            {mode === 'login' ? 'SIGNAL RECEIVED' : 'INITIALIZE NODE'}
          </CardTitle>
          <CardDescription className="text-sm font-bold uppercase tracking-widest text-[#71767B] mt-2">
            Protocol: Objective Truth Extraction
          </CardDescription>
        </CardHeader>
        
        <CardContent className="p-8">
           <div className="grid grid-cols-2 gap-4 mb-8">
             <Button variant="outline" className="rounded-2xl font-black text-xs uppercase tracking-widest border-[#2F3336] bg-[#202327]/50 hover:bg-[#202327] h-12">
               <Github className="mr-2 w-4 h-4" />
               GitHub
             </Button>
             <Button variant="outline" className="rounded-2xl font-black text-xs uppercase tracking-widest border-[#2F3336] bg-[#202327]/50 hover:bg-[#202327] h-12">
               <Mail className="mr-2 w-4 h-4" />
               Google
             </Button>
           </div>

           <div className="relative mb-8 text-center">
             <div className="absolute inset-0 flex items-center"><span className="w-full border-t border-[#2F3336]" /></div>
             <span className="relative bg-[#16181C] px-4 text-[10px] font-black uppercase text-[#71767B] tracking-widest leading-none">Access Point</span>
           </div>

           <form onSubmit={handleAuth} className="space-y-6">
             {mode === 'signup' && (
               <div className="space-y-2">
                 <label className="text-[10px] font-black uppercase tracking-widest text-[#71767B] ml-1">Identity Tag</label>
                 <Input placeholder="Full Legal Name" className="rounded-2xl h-12 bg-[#202327] border-none px-6 focus:ring-1 focus:ring-[#1D9BF0] transition-all" />
               </div>
             )}
             <div className="space-y-2">
               <label className="text-[10px] font-black uppercase tracking-widest text-[#71767B] ml-1">Frequency Address</label>
               <Input type="email" placeholder="name@truthx.io" className="rounded-2xl h-12 bg-[#202327] border-none px-6 focus:ring-1 focus:ring-[#1D9BF0] transition-all" />
             </div>
             <div className="space-y-2">
               <label className="text-[10px] font-black uppercase tracking-widest text-[#71767B] ml-1">Encryption Key</label>
               <Input type="password" placeholder="••••••••" className="rounded-2xl h-12 bg-[#202327] border-none px-6 focus:ring-1 focus:ring-[#1D9BF0] transition-all" />
             </div>
             
             <Button className="w-full h-14 rounded-2xl font-black text-md uppercase tracking-[0.2em] mt-4 bg-[#1D9BF0] hover:bg-[#1a8cd8] shadow-lg shadow-[#1D9BF0]/20 text-glow" disabled={isLoading}>
               {isLoading ? "AUTHENTICATING..." : mode === 'login' ? 'ENTER NETWORK' : 'SYNC NODE'}
             </Button>
           </form>
        </CardContent>

        <CardFooter className="pb-10 pt-0 justify-center">
          <p className="text-xs font-bold uppercase tracking-widest text-[#71767B]">
            {mode === 'login' ? "Protocol missing?" : "Already verified?"}
            <Link to={`/auth?mode=${mode === 'login' ? 'signup' : 'login'}`} className="text-[#1D9BF0] font-black ml-2 hover:underline">
              {mode === 'login' ? 'INITIALIZE' : 'RE-SYNC'}
            </Link>
          </p>
        </CardFooter>
      </Card>
    </div>
  );
}
