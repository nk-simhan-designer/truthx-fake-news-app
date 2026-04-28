import { Post, useFeedStore } from '@/store/feedStore';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { useState } from 'react';
import { 
  BarChart2, 
  Heart, 
  MessageCircle, 
  Repeat2, 
  Share, 
  ShieldCheck, 
  AlertTriangle,
  Info,
  CheckCircle2
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { motion } from 'framer-motion';

export default function PostCard({ post }: any) {
  const [isVerifying, setIsVerifying] = useState(false);
  const { verifyPost } = useFeedStore();
  const hasAnalysis = !!post.analysis;
  const isFalse = post.analysis?.label === 'False' || post.analysis?.label === 'Potentially Misleading';

  const handleVerify = (e: any) => {
    e.stopPropagation();
    setIsVerifying(true);
    setTimeout(() => {
      verifyPost(post.id);
      setIsVerifying(false);
    }, 1500);
  };
  
  const getLabelColor = (label: string) => {
    switch (label) {
      case 'Reliable': return 'text-green-400 border-green-500/30 bg-green-950/10';
      case 'Needs Context': return 'text-yellow-400 border-yellow-500/30 bg-yellow-950/10';
      case 'Potentially Misleading': return 'text-orange-400 border-orange-500/30 bg-orange-950/10';
      case 'False': return 'text-red-400 border-red-500/30 bg-red-950/10';
      default: return 'text-[#71767B]';
    }
  };

  return (
    <div className={cn(
      "p-4 hover:bg-[#0F1419]/30 transition-colors cursor-pointer group/card border-b border-[#2F3336]",
      isFalse && "bg-[#0F1419]/20"
    )}>
      <div className="flex gap-3">
        <Avatar className="w-12 h-12 rounded-full">
          <AvatarImage src={post.author.avatar} />
          <AvatarFallback>{post.author.name[0]}</AvatarFallback>
        </Avatar>
        
        <div className="flex-grow flex flex-col gap-1">
          <div className="flex items-center gap-1">
            <span className="font-bold text-[#E7E9EA] hover:underline">{post.author.name}</span>
            {post.author.isVerified && <CheckCircle2 className="w-4 h-4 fill-[#1D9BF0] text-black" />}
            <span className="text-[#71767B] text-sm font-medium ml-1">@{post.author.username} · {post.timestamp}</span>
          </div>
          
          <p className="text-[15px] leading-relaxed text-[#E7E9EA] whitespace-pre-wrap">{post.content}</p>

          {post.image && (
            <div className="mt-3 rounded-2xl border border-[#2F3336] overflow-hidden bg-[#16181C]">
              <img src={post.image} alt="Post content" className="w-full h-auto max-h-[512px] object-cover" />
            </div>
          )}

          {!hasAnalysis && (
            <motion.div 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-3"
            >
              <Button 
                onClick={handleVerify}
                disabled={isVerifying}
                variant="outline"
                className="w-full rounded-2xl border-[#2F3336] bg-[#0A0B0D] hover:bg-[#1D1F23]/40 text-white font-black text-xs uppercase tracking-widest h-10 gap-2 overflow-hidden relative group"
              >
                {isVerifying ? (
                   <span className="flex items-center gap-2">
                     <span className="w-2 h-2 bg-blue-500 rounded-full animate-ping" />
                     Detecting Patterns...
                   </span>
                ) : (
                  <>
                    <ShieldCheck className="w-4 h-4 text-[#1D9BF0] group-hover:scale-110 transition-transform" />
                    Scan Content Authenticity
                  </>
                )}
                <motion.div 
                  className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000"
                />
              </Button>
            </motion.div>
          )}

          {/* AI Analysis Integration - Geometric balance style */}
          {hasAnalysis && (
            <div className={cn(
              "mt-3 p-3 rounded-2xl border flex flex-col gap-2",
              getLabelColor(post.analysis!.label)
            )}>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 font-bold text-xs uppercase tracking-wider">
                  <span className={cn("flex h-2 w-2 rounded-full animate-pulse", isFalse ? "bg-red-500" : "bg-green-500")} />
                  TruthX AI: {post.analysis!.label}
                </div>
                <span className="text-[10px] font-mono opacity-70">Confidence: {post.analysis!.score}%</span>
              </div>
              
              <p className="text-xs opacity-80 leading-normal">
                {post.analysis!.summary}
              </p>
              
              <Dialog>
                <DialogTrigger
                  render={
                    <Button
                      variant="ghost"
                      size="sm"
                      className="h-7 text-[10px] font-black uppercase tracking-tighter rounded-full bg-white/5 hover:bg-white/10 mt-1 w-fit"
                    >
                      Full Verification Report
                    </Button>
                  }
                />
                <DialogContent className="sm:max-w-[500px] border-[#2F3336] bg-[#0A0B0D] text-[#E7E9EA] overflow-hidden">
                  <div className="absolute top-0 right-0 w-full h-1 bg-gradient-to-r from-transparent via-[#1D9BF0] to-transparent" />
                  <DialogHeader>
                    <DialogTitle className="flex items-center gap-3 text-white text-2xl font-black italic tracking-tighter">
                      <div className="p-2 bg-[#1D9BF0]/10 rounded-xl border border-[#1D9BF0]/20">
                        <ShieldCheck className="w-8 h-8 text-[#1D9BF0] animate-pulse" />
                      </div>
                      VERIFICATION LOG
                    </DialogTitle>
                  </DialogHeader>
                  
                  <div className="space-y-6 pt-4 text-[#E7E9EA]">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium">Credibility Score</span>
                      <Badge className={cn("bg-transparent border", getLabelColor(post.analysis!.label))}>
                        {post.analysis!.label}
                      </Badge>
                    </div>
                    
                    <div className="space-y-3">
                      <div className="flex justify-between text-xs font-bold uppercase tracking-widest text-[#71767B]">
                        <span>Confidence Level</span>
                        <span>{post.analysis!.score}%</span>
                      </div>
                      <Progress value={post.analysis!.score} className="h-2 bg-[#202327]" />
                    </div>
                    
                    <div className="p-4 bg-[#16181C] rounded-2xl border border-[#2F3336]">
                      <h4 className="font-bold flex items-center gap-2 mb-2 text-white">
                        <Info className="w-4 h-4 text-[#1D9BF0]" />
                        Analysis Summary
                      </h4>
                      <p className="text-sm leading-relaxed text-[#71767B]">
                        {post.analysis!.details || post.analysis!.summary}
                      </p>
                    </div>

                    <div className="space-y-3">
                      <h4 className="text-sm font-bold uppercase tracking-wider text-[#71767B]">Verified Fact Checks</h4>
                      <div className="space-y-2">
                        {post.analysis!.factChecks.map((check: any, i: number) => (
                          <div key={i} className="p-3 bg-[#1D1F23]/40 border border-[#2F3336] rounded-xl text-sm space-y-1">
                            <div className="flex justify-between items-start">
                              <span className="font-bold text-[#1D9BF0]">{check.source}</span>
                            </div>
                            <p className="text-[#E7E9EA] italic">"{check.claim}"</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </DialogContent>
              </Dialog>
            </div>
          )}

          {/* Action Buttons */}
          <div className="flex items-center justify-between mt-3 text-[#71767B] max-w-md">
            <Button variant="ghost" size="sm" className="rounded-full group hover:bg-[#1D9BF0]/10 hover:text-[#1D9BF0] transition-all gap-2 px-3 text-[#E7E9EA]">
              <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}>
                <MessageCircle className="w-[18px] h-[18px]" />
              </motion.div>
              <span className="text-xs font-bold">{post.replies}</span>
            </Button>
            <Button variant="ghost" size="sm" className="rounded-full group hover:bg-green-500/10 hover:text-green-500 transition-all gap-2 px-3 text-[#E7E9EA]">
              <motion.div whileHover={{ rotate: 180 }} transition={{ duration: 0.3 }} whileTap={{ scale: 0.8 }}>
                <Repeat2 className="w-[18px] h-[18px]" />
              </motion.div>
              <span className="text-xs font-bold">{post.reposts}</span>
            </Button>
            <Button variant="ghost" size="sm" className="rounded-full group hover:bg-rose-500/10 hover:text-rose-500 transition-all gap-2 px-3 text-[#E7E9EA]">
              <motion.div 
                whileHover={{ scale: 1.2 }} 
                whileTap={{ scale: 0.7, rotate: -15 }}
                transition={{ type: "spring", stiffness: 400, damping: 10 }}
              >
                <Heart className="w-[18px] h-[18px]" />
              </motion.div>
              <span className="text-xs font-bold">{post.likes}</span>
            </Button>
            <Button variant="ghost" size="sm" className="rounded-full group hover:bg-blue-500/10 hover:text-blue-500 transition-all gap-2 px-3 text-[#E7E9EA]">
              <motion.div whileHover={{ scale: 1.1, y: -2 }} whileTap={{ scale: 0.9 }}>
                <BarChart2 className="w-[18px] h-[18px]" />
              </motion.div>
              <span className="text-xs font-bold">{post.views}</span>
            </Button>
            <div className="flex items-center gap-0">
               <Button variant="ghost" size="icon" className="rounded-full w-9 h-9 hover:bg-[#1D1F23]/60 hover:text-[#1D9BF0] text-[#E7E9EA]">
                <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}>
                  <Share className="w-[18px] h-[18px]" />
                </motion.div>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
