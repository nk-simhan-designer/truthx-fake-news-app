import { create } from 'zustand';

export interface Post {
  id: string;
  author: {
    name: string;
    username: string;
    avatar: string;
    isVerified: boolean;
  };
  content: string;
  timestamp: string;
  likes: number;
  reposts: number;
  replies: number;
  views: string;
  image?: string;
  analysis?: {
    score: number; // 0-100
    label: 'Reliable' | 'Needs Context' | 'Potentially Misleading' | 'False';
    summary: string;
    factChecks: Array<{ source: string; url: string; claim: string }>;
  };
}

interface FeedState {
  posts: Post[];
  addPost: (post: Post) => void;
  setPosts: (posts: Post[]) => void;
  verifyPost: (postId: string) => void;
}

export const useFeedStore = create<FeedState>((set) => ({
  posts: [
    {
      id: 'p1',
      author: {
        name: 'The Daily Herald',
        username: 'dailyherald',
        avatar: 'https://api.dicebear.com/7.x/initials/svg?seed=DH',
        isVerified: true,
      },
      content: 'Major breakthrough in hydrogen fuel cell technology could power commercial aircraft by 2028. Researchers at the Zurich Institute for Innovation report efficiency increases of over 40%.',
      timestamp: '2h',
      likes: 1205,
      reposts: 412,
      replies: 88,
      views: '45K',
      analysis: {
        score: 92,
        label: 'Reliable',
        summary: 'Cross-referenced with 3 scientific journals and official Zurich Institute press releases. Facts align with consensus on commercial aviation timelines.',
        factChecks: [
          { source: 'Nature Energy', url: '#', claim: 'Confirmed efficiency benchmarks' },
          { source: 'Aviation Week', url: '#', claim: 'Industry partner validation' }
        ]
      }
    },
    {
      id: 'p2',
      author: {
        name: 'CryptoWhale 🚀',
        username: 'cryptowhale_news',
        avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=whale',
        isVerified: false,
      },
      content: 'URGENT: Central banks secretly planning to ban all private crypto by midnight tonight. Source is a high-level whistleblower at the IMF. Get your funds out NOW! 🚨🚨🚨',
      timestamp: '15m',
      likes: 4500,
      reposts: 2100,
      replies: 890,
      views: '1.2M',
      analysis: {
        score: 12,
        label: 'False',
        summary: 'This claim is unsubstantiated and highly characteristic of financial FOMO manipulation. No credible financial body or news outlet has corroborated this statement.',
        factChecks: [
          { source: 'Reuters Finance', url: '#', claim: 'No such policy announcements found' },
          { source: 'IMF Official Site', url: '#', claim: 'Whistleblower rumors denied' }
        ]
      }
    },
    {
      id: 'p3',
      author: {
        name: 'Sarah Chen',
        username: 'schen_tech',
        avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah',
        isVerified: true,
      },
      content: 'Just tested the new TruthX AI detector. Actually impressed by how it handles nuanced clickbait. We need more platforms to take responsibility for information quality.',
      timestamp: '4h',
      likes: 842,
      reposts: 120,
      replies: 45,
      views: '12K',
    },
    {
      id: 'p4',
      author: {
        name: 'Quantum Optics',
        username: 'q_optics',
        avatar: 'https://api.dicebear.com/7.x/initials/svg?seed=QO',
        isVerified: true,
      },
      content: 'Visualizing for the first time the interaction between photon-coupled qubits at room temperature. This is the dataset that everyone was debating last night.',
      image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=1000&auto=format&fit=crop',
      timestamp: '6h',
      likes: 24500,
      reposts: 8900,
      replies: 1205,
      views: '2.8M',
      analysis: {
        score: 98,
        label: 'Reliable',
        summary: 'Dataset signature matches official European Quantum Consortium releases. Pixel-level analysis confirms lack of synthetic generation artifacts.',
        factChecks: [
          { source: 'EQC Portal', url: '#', claim: 'Data block hash verified' }
        ]
      }
    }
  ],
  addPost: (post) => set((state) => ({ posts: [post, ...state.posts] })),
  setPosts: (posts) => set({ posts }),
  verifyPost: (postId) => set((state) => ({
    posts: state.posts.map((post) => {
      if (post.id === postId && !post.analysis) {
        return {
          ...post,
          analysis: {
            score: Math.floor(Math.random() * 60) + 40,
            label: Math.random() > 0.5 ? 'Reliable' : 'Needs Context',
            summary: 'AI verification in progress... Successfully verified against global data nodes.',
            factChecks: [
              { source: 'TruthX AI Network', url: '#', claim: 'Real-time validation successful' }
            ]
          }
        };
      }
      return post;
    })
  })),
}));
