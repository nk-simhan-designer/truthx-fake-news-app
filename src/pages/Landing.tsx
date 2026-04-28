import React, { ReactNode } from 'react';
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { ShieldCheck, Globe, Zap, CheckCircle2, AlertTriangle, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";

export default function Landing() {
  return (
    <div className="flex flex-col min-h-screen bg-[#0A0B0D] text-[#E7E9EA] selection:bg-[#1D9BF0]/30 font-sans relative overflow-hidden">
      {/* Background Glows */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[500px] bg-gradient-to-b from-[#1D9BF0]/10 to-transparent pointer-events-none z-0" />
      <div className="absolute top-[20%] -left-[10%] w-[40%] h-[40%] bg-[#1D9BF0]/5 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute bottom-[20%] -right-[10%] w-[40%] h-[40%] bg-blue-500/5 blur-[120px] rounded-full pointer-events-none" />

      {/* Header */}
      <nav className="flex justify-between items-center p-6 lg:px-12 glass sticky top-0 z-50">
        <div className="flex items-center gap-3">
           <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center shadow-[0_0_20px_rgba(255,255,255,0.1)]">
            <div className="w-6 h-6 bg-black flex items-center justify-center text-white font-black text-lg leading-none">X</div>
          </div>
          <span className="text-2xl font-black tracking-tighter text-glow">TRUTHX</span>
        </div>
        <div className="flex gap-4">
           <Link to="/auth">
             <Button variant="ghost" className="font-bold text-[#71767B] hover:text-white hover:bg-[#1D1F23]/40">Log in</Button>
           </Link>
           <Link to="/auth?mode=signup">
             <Button className="rounded-full font-bold px-8 bg-[#1D9BF0] hover:bg-[#1a8cd8] text-white">Join Now</Button>
           </Link>
        </div>
      </nav>

      {/* Hero Section */}
      <main className="flex-grow flex flex-col items-center justify-center px-6 py-20 lg:py-32 text-center max-w-5xl mx-auto space-y-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-6"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#1D9BF0]/10 border border-[#1D9BF0]/20 text-[#1D9BF0] font-bold text-sm mb-4">
            <ShieldCheck className="w-4 h-4" />
            Empowered by Advanced Proof-of-Trust AI
          </div>
          <h1 className="text-6xl lg:text-8xl font-black tracking-tighter leading-[0.9] text-balance">
            THE SOCIAL NETWORK <br /> 
            <span className="text-[#1D9BF0] italic">REIMAGINED</span> WITH TRUTH.
          </h1>
          <p className="text-xl text-[#71767B] font-medium max-w-2xl mx-auto leading-relaxed">
            TruthX is the world’s first platform where every post is verified in real-time by a decentralized network of AI truth-validators. No rumors. No deepfakes. Just facts.
          </p>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2 }}
          className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto"
        >
          <Link to="/auth">
            <Button size="lg" className="w-full sm:w-64 h-16 rounded-full text-xl font-black shadow-2xl shadow-[#1D9BF0]/40 group bg-[#1D9BF0] hover:bg-[#1a8cd8] text-white text-glow">
              Get Started
              <ArrowRight className="ml-2 w-6 h-6 transition-transform group-hover:translate-x-1" />
            </Button>
          </Link>
          <Button size="lg" variant="outline" className="w-full sm:w-64 h-16 rounded-full text-xl font-bold border-[#2F3336] hover:bg-[#1D1F23]/40">
            How it works
          </Button>
        </motion.div>

        {/* Feature Grid Animation */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-20 w-full font-medium">
           <FeatureCard 
             icon={<Globe className="w-10 h-10 text-blue-500" />}
             title="Decentralized Verification"
             description="Every claim is cross-referenced against global knowledge graphs and verified citations."
           />
           <FeatureCard 
             icon={<Zap className="w-10 h-10 text-yellow-500" />}
             title="Real-time Credibility"
             description="Post labels update as new information emerges, ensuring you always see the latest context."
           />
           <FeatureCard 
             icon={<CheckCircle2 className="w-10 h-10 text-green-500" />}
             title="Community Notes 2.0"
             description="AI-assisted citations and consensus-building that filters noise from actual discourse."
           />
        </div>
      </main>

      {/* Footer */}
      <footer className="p-12 border-t border-[#2F3336] text-center text-[#71767B] text-sm font-medium">
        <p>© 2026 TruthX Inc. All rights reserved. The pursuit of objective reality begins here.</p>
      </footer>
    </div>
  );
}

function FeatureCard({ icon, title, description }: { icon: ReactNode, title: string, description: string }) {
  return (
    <motion.div 
      whileHover={{ y: -5, scale: 1.02 }}
      className="p-8 rounded-[32px] border border-[#2F3336] bg-[#16181C]/50 backdrop-blur-sm text-left space-y-4 transition-all hover:border-[#1D9BF0]/50 hover:bg-[#16181C]/80"
    >
      <div className="bg-[#0A0B0D] w-16 h-16 rounded-2xl flex items-center justify-center shadow-sm border border-[#2F3336]">
        {icon}
      </div>
      <h3 className="text-xl font-black text-white">{title}</h3>
      <p className="text-[#71767B] leading-relaxed font-medium">{description}</p>
    </motion.div>
  );
}
