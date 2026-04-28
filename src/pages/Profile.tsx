import { useFeedStore } from '@/store/feedStore';
import PostCard from '@/components/feed/PostCard';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Calendar, MapPin, Link as LinkIcon, CheckCircle2 } from 'lucide-react';
import { useAuthStore } from '@/store/authStore';
import { useParams } from 'react-router-dom';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs';

export default function Profile() {
  const { username } = useParams();
  const { user } = useAuthStore();
  const { posts } = useFeedStore();
  
  // For demo, assume this is the current user or a mock prominent user
  const profileUser = username === user?.username ? user : {
    name: 'Truth Sentinel',
    username: 'sentinel_news',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=sentinel',
    bio: 'Official platform monitoring account. Detecting misinformation in real-time. #TruthVanguard',
    isVerified: true,
    joined: 'January 2026',
    following: 120,
    followers: '1.2M'
  };

  const userPosts = posts.filter(p => true); // Show all for demo

  return (
    <div className="flex flex-col pb-20 bg-[#0A0B0D] text-[#E7E9EA]">
      {/* Header */}
      <div className="p-3 border-b border-[#2F3336] sticky top-0 bg-[#0A0B0D]/80 backdrop-blur-md z-20 flex items-center gap-6">
        <button onClick={() => window.history.back()} className="p-2 hover:bg-[#1D1F23] rounded-full transition-colors">
          <svg viewBox="0 0 24 24" className="w-5 h-5 text-white" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M19 12H5m7 7-7-7 7-7"/></svg>
        </button>
        <div>
          <h1 className="text-xl font-black tracking-tight leading-none">{profileUser.name}</h1>
          <p className="text-xs text-[#71767B] font-bold mt-1 uppercase tracking-widest">{userPosts.length} INTEL LOGS</p>
        </div>
      </div>

      {/* Banner */}
      <div className="h-48 bg-[#16181C] relative border-b border-[#2F3336]">
        <img 
          src="https://images.unsplash.com/photo-1620641788421-7a1c342ea42e?q=80&w=1000&auto=format&fit=crop" 
          className="w-full h-full object-cover opacity-30 grayscale" 
          alt="Profile Header"
        />
        <div className="absolute -bottom-16 left-4 p-1 bg-[#0A0B0D] rounded-full">
           <Avatar className="w-32 h-32 border-4 border-[#0A0B0D]">
            <AvatarImage src={profileUser.avatar} />
            <AvatarFallback>{profileUser.name[0]}</AvatarFallback>
          </Avatar>
        </div>
      </div>

      <div className="mt-20 px-4 space-y-5">
        <div className="flex justify-between items-start">
           <div>
             <h2 className="text-2xl font-black flex items-center gap-1.5 tracking-tight">
               {profileUser.name}
               {profileUser.isVerified && <CheckCircle2 className="w-5 h-5 fill-[#1D9BF0] text-[#0A0B0D]" />}
             </h2>
             <p className="text-[#71767B] font-bold text-sm tracking-tight">@{profileUser.username}</p>
           </div>
           <Button className="rounded-full px-6 font-black bg-white text-black hover:bg-[#E7E9EA] border-none">Follow</Button>
        </div>

        <p className="text-[15px] font-medium leading-relaxed max-w-lg">{profileUser.bio}</p>

        <div className="flex flex-wrap gap-x-4 gap-y-2 text-[#71767B] text-sm font-bold tracking-tight">
           <div className="flex items-center gap-1">
             <MapPin className="w-4 h-4" />
             Geneva, Switzerland
           </div>
           <div className="flex items-center gap-1 text-[#1D9BF0] hover:underline cursor-pointer">
             <LinkIcon className="w-4 h-4" />
             truthx.io/sentinel
           </div>
           <div className="flex items-center gap-1">
             <Calendar className="w-4 h-4" />
             Joined {profileUser.joined}
           </div>
        </div>

        <div className="flex gap-6 font-bold text-sm">
           <p className="hover:underline cursor-pointer"><span className="text-[#E7E9EA]">{profileUser.following}</span> <span className="text-[#71767B]">Following</span></p>
           <p className="hover:underline cursor-pointer"><span className="text-[#E7E9EA]">{profileUser.followers}</span> <span className="text-[#71767B]">Followers</span></p>
        </div>
      </div>

      {/* Tabs */}
      <Tabs defaultValue="posts" className="w-full mt-6">
        <TabsList className="w-full h-14 bg-transparent rounded-none p-0 border-b border-[#2F3336]">
          {['Posts', 'Replies', 'Highlights', 'Media'].map((tab) => (
            <TabsTrigger 
              key={tab.toLowerCase()}
              value={tab.toLowerCase()} 
              className="flex-grow h-full data-[state=active]:bg-transparent data-[state=active]:shadow-none data-[state=active]:border-b-4 data-[state=active]:border-[#1D9BF0] rounded-none font-black text-sm uppercase tracking-widest text-[#71767B] data-[state=active]:text-[#E7E9EA] transition-all"
            >
              {tab}
            </TabsTrigger>
          ))}
        </TabsList>
        <TabsContent value="posts" className="divide-y divide-[#2F3336] transition-all m-0">
          {userPosts.map((post) => (
             <PostCard key={post.id} post={post} />
          ))}
        </TabsContent>
        <TabsContent value="replies" className="p-10 text-center text-[#71767B] font-bold italic">
          No replies yet.
        </TabsContent>
      </Tabs>
    </div>
  );
}

