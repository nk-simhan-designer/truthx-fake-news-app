import { useState } from 'react';
import { useAuthStore } from '@/store/authStore';
import { useFeedStore } from '@/store/feedStore';
import { Button } from '@/components/ui/button';
import { Image, MapPin, Smile, Calendar, List, ShieldCheck } from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { cn } from '@/lib/utils';

export default function Composer() {
  const [content, setContent] = useState('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [preAnalysis, setPreAnalysis] = useState<any>(null);
  const { user } = useAuthStore();
  const { addPost } = useFeedStore();

  const handleAnalyze = () => {
    if (!content.trim()) return;
    setIsAnalyzing(true);
    // Simulate API delay
    setTimeout(() => {
      setPreAnalysis({
        score: Math.floor(Math.random() * 40) + 60,
        label: 'Reliable',
        summary: 'Content appears consistent with real-time news data and verified sources.'
      });
      setIsAnalyzing(false);
    }, 1500);
  };

  const handlePost = () => {
    if (!content.trim()) return;
    
    addPost({
      id: Date.now().toString(),
      author: {
        name: user?.name || 'User',
        username: user?.username || 'user',
        avatar: user?.avatar || '',
        isVerified: user?.isVerified || false,
      },
      content,
      timestamp: 'Just now',
      likes: 0,
      reposts: 0,
      replies: 0,
      views: '0',
      analysis: preAnalysis ? {
        ...preAnalysis,
        factChecks: [{ source: 'TruthX Pre-Check', url: '#', claim: 'Pre-posting validation' }]
      } : undefined
    });
    
    setContent('');
    setPreAnalysis(null);
  };

  return (
    <div className="p-4 border-b border-[#2F3336] flex gap-3 bg-[#0A0B0D]">
      <Avatar className="w-12 h-12 rounded-full">
        <AvatarImage src={user?.avatar} />
        <AvatarFallback>{user?.name?.[0]}</AvatarFallback>
      </Avatar>
      
      <div className="flex-grow flex flex-col gap-2">
        <textarea
          value={content}
          onChange={(e) => {
            setContent(e.target.value);
            if (preAnalysis) setPreAnalysis(null);
          }}
          placeholder="What's happening?"
          className="w-full bg-transparent border-none text-xl outline-none resize-none min-h-[80px] placeholder-[#71767B] pt-2"
        />

        {preAnalysis && (
          <div className="mb-2 p-4 rounded-2xl bg-[#1D9BF0]/5 border border-[#1D9BF0]/20 flex items-center justify-between group animate-in fade-in slide-in-from-top-2">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-[#1D9BF0]/10 flex items-center justify-center">
                <ShieldCheck className="w-4 h-4 text-[#1D9BF0]" />
              </div>
              <div>
                <p className="text-[10px] font-black text-[#1D9BF0] uppercase tracking-widest">Pre-Analysis: {preAnalysis.label}</p>
                <p className="text-xs font-medium text-[#71767B]">{preAnalysis.summary}</p>
              </div>
            </div>
            <div className="text-right">
              <p className="text-sm font-black italic tracking-tighter text-white">{preAnalysis.score}%</p>
              <p className="text-[8px] font-bold text-[#71767B] uppercase tracking-widest">Confidence</p>
            </div>
          </div>
        )}
        
        <div className="flex items-center justify-between pt-3 border-t border-[#2F3336]">
          <div className="flex items-center gap-1">
            {[
              { icon: Image, label: 'Media' },
              { icon: List, label: 'Poll' },
              { icon: Smile, label: 'Emoji' },
              { icon: Calendar, label: 'Schedule' },
              { icon: MapPin, label: 'Location' },
            ].map((item, i) => (
              <Button key={i} variant="ghost" size="icon" className="w-9 h-9 rounded-full text-[#1D9BF0] hover:bg-[#1D9BF0]/10 p-2">
                <item.icon className="w-5 h-5" />
              </Button>
            ))}
            <div className="w-[1px] h-6 bg-[#2F3336] mx-2" />
            <Button 
              variant="ghost" 
              size="sm" 
              onClick={handleAnalyze}
              disabled={!content.trim() || isAnalyzing || !!preAnalysis}
              className="rounded-full px-4 h-9 font-black text-[10px] uppercase tracking-wider bg-[#1D9BF0]/10 border border-[#1D9BF0]/20 hover:bg-[#1D9BF0]/20 text-[#1D9BF0] disabled:opacity-30 transition-all flex items-center gap-2"
            >
              <ShieldCheck className={cn("w-3.5 h-3.5", isAnalyzing && "animate-spin")} />
              {isAnalyzing ? "ANALYZING..." : preAnalysis ? "VERIFIED" : "VERIFY TRUTH"}
            </Button>
          </div>
          
          <Button 
            disabled={!content.trim()}
            onClick={handlePost}
            className={cn(
              "rounded-full px-6 h-9 font-black text-sm bg-white text-black hover:bg-[#E7E9EA] transition-all",
              !content.trim() && "opacity-50"
            )}
          >
            Post
          </Button>
        </div>
      </div>
    </div>
  );
}
