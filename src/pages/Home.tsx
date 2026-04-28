import { useFeedStore } from '@/store/feedStore';
import PostCard from '@/components/feed/PostCard';
import Composer from '@/components/feed/Composer';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';

export default function Home() {
  const { posts } = useFeedStore();

  return (
    <div className="flex flex-col min-h-screen">
      {/* Header */}
      <div className="sticky top-0 z-20 bg-[#0A0B0D]/80 backdrop-blur-md border-b border-[#2F3336]">
        <h1 className="p-4 text-xl font-black text-[#E7E9EA] tracking-tight">Home Feed</h1>
        <Tabs defaultValue="for-you" className="w-full">
          <TabsList className="w-full h-12 bg-transparent rounded-none p-0">
            <TabsTrigger 
              value="for-you" 
              className="flex-grow h-full data-[state=active]:bg-transparent data-[state=active]:shadow-none data-[state=active]:border-b-4 data-[state=active]:border-[#1D9BF0] rounded-none font-bold text-[#71767B] data-[state=active]:text-[#E7E9EA] transition-all"
            >
              For you
            </TabsTrigger>
            <TabsTrigger 
              value="verified" 
              className="flex-grow h-full data-[state=active]:bg-transparent data-[state=active]:shadow-none data-[state=active]:border-b-4 data-[state=active]:border-[#1D9BF0] rounded-none font-bold text-[#71767B] data-[state=active]:text-[#E7E9EA] transition-all"
            >
              Truth Verified
            </TabsTrigger>
          </TabsList>
        </Tabs>
      </div>

      {/* Composer */}
      <Composer />

      {/* Feed */}
      <div className="flex flex-col divide-y divide-border/50">
        {posts.map((post) => (
          <PostCard key={post.id} post={post} />
        ))}
      </div>
    </div>
  );
}
