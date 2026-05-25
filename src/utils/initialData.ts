import { BlogPost, Comment, User } from "../types";

export const SAMPLE_USERS: User[] = [
  {
    id: "user-1",
    name: "Elena Rostova",
    username: "elena_writes",
    email: "elena@blogify.com",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&h=150&q=80",
    createdAt: "2026-01-10T14:32:00Z"
  },
  {
    id: "user-2",
    name: "Marcus Vance",
    username: "marcus_design",
    email: "marcus@blogify.com",
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=150&h=150&q=80",
    createdAt: "2026-02-15T09:12:00Z"
  },
  {
    id: "user-3",
    name: "Clara Amari",
    username: "clara_lifestyle",
    email: "clara@blogify.com",
    avatar: "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=150&h=150&q=80",
    createdAt: "2026-03-24T18:45:00Z"
  }
];

export const SAMPLE_POSTS: BlogPost[] = [
  {
    id: "post-1",
    title: "The Art of Restraint in Modern Typography",
    content: `Typography is not merely the selection of fonts; it is the deliberate management of space, weight, and silence on a page. When we design for the modern web, we are often tempted to fill every empty pixel with decorative flourishes or heavy font weights. 

### 1. Silence as a Visual Tool
Just as silence in music creates rhythm, negative space in design gives type room to breathe. When lines of text are crowded, the human eye tires quickly. By introducing generous line-heights (between 1.6 and 1.8 for long-form prose) and ample margins, we make reading effortless and pleasing.

### 2. The Golden Rule of Font Pairing
A common mistake is using too many active fonts. Strong, striking visual identities can be built by pairing a singular, high-contrast serif font for titles with a neutral, highly legible sans-serif for body text. 
* **Serif Display Elements**: Invoke heritage, literary depth, and slow, deliberate consumption.
* **Sans-serif Body Systems**: Ensure maximum clarity, geometric rhythm, and high readability across diverse screen sizes.

### 3. The Shift to High Contrast & Pure Pigment
In this piece, we explore how reducing the overall primary visual colors to pure charcoal text on a warm cream canvas creates an organic reading environment that mimics editorial journals. This reduces eye strain and elevates the prose itself above the digital medium.`,
    excerpt: "Exploring the crucial role of negative space, font pairing, and visual silence in digital editorial design.",
    coverUrl: "https://images.unsplash.com/photo-1516962215378-7fa2e137ae93?auto=format&fit=crop&w=800&h=450&q=80",
    authorId: "user-2",
    authorName: "Marcus Vance",
    authorAvatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=150&h=150&q=80",
    category: "Design",
    tags: ["Typography", "Minimalism", "WebDesign"],
    createdAt: "2026-05-20T10:00:00Z",
    readTime: "4 min read",
    likes: 24,
    likedBy: ["user-1", "user-3"],
    commentsCount: 3
  },
  {
    id: "post-2",
    title: "Building Resilient Single-Page Web Architectures",
    content: `In the race to implement the newest rendering frameworks, developers frequently lose sight of the core browser primitives. Resiliency in web development is not about adding more abstractions—it is about designing software that degrades gracefully and handles network failures with intelligence.

### Native APIs vs Heavy Framework State
Before reaching for an external NPM dependency, we should challenge ourselves: is this something that can be handled natively using clean DOM APIs or native React state hooks? Custom components built with vanilla logic are inherently faster, have zero bundle-size overhead, and do not break when package dependencies drift.

### The Power of Local-First Hydration
When creating highly interactive client applications like blog comments or task managers, utilizing local cache systems ('localStorage') before performing network synchronization gives users a snappy, instant-feedback interface.
1. Save application operations instantly inside local client state.
2. Synchronize with the persistent storage array asynchronously.
3. Handle conflict resolution with clear timestamps.

The ultimate goal of clean architecture is to keep interfaces modular, types strictly checked, and files split securely to maximize maintainability.`,
    excerpt: "Why modern web engineering benefits from lightweight state, native browser tools, and resilient architectural approaches.",
    coverUrl: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=800&h=450&q=80",
    authorId: "user-1",
    authorName: "Elena Rostova",
    authorAvatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&h=150&q=80",
    category: "Technology",
    tags: ["React", "JavaScript", "Architecture"],
    createdAt: "2026-05-22T14:15:00Z",
    readTime: "5 min read",
    likes: 42,
    likedBy: ["user-2"],
    commentsCount: 2
  },
  {
    id: "post-3",
    title: "Cultivating Focus in a Digital Workspace",
    content: `Our physical and digital environments dictate our mental clarity. In an age where digital notifications compete aggressively for our attention, designing an environment that protects deep work is the highest leverage health choice any creative professional can make.

### The Notification Audit
Most notification structures are set up to serve the sender, not the recipient. By turning off non-human alerts and setting aside batch communication times, we can reclaim hours of undisrupted focal flow.

### Intentional Space Setup
A clean desk, consistent lighting, and digital workspace layouts that hide unnecessary status indicators help direct all focus outward. When writing posts or coding, we should seek immersive full-screen editor states where text, margins, and our thoughts are the only elements in view.`,
    excerpt: "A practical guide to quietening notifications, configuring physical workspaces, and establishing creative habits.",
    coverUrl: "https://images.unsplash.com/photo-1499750310107-5fef28a66643?auto=format&fit=crop&w=800&h=450&q=80",
    authorId: "user-3",
    authorName: "Clara Amari",
    authorAvatar: "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=150&h=150&q=80",
    category: "Productivity",
    tags: ["Focus", "Workspace", "Mindfulness"],
    createdAt: "2026-05-23T08:30:00Z",
    readTime: "3 min read",
    likes: 18,
    likedBy: ["user-1"],
    commentsCount: 1
  }
];

export const SAMPLE_COMMENTS: Comment[] = [
  {
    id: "comment-1",
    postId: "post-1",
    authorId: "user-1",
    authorName: "Elena Rostova",
    authorAvatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&h=150&q=80",
    content: "Absolutely love the emphasis on visual silence. Clean editorial layout matters so much more than packing features. Fantastic writeup, Marcus!",
    createdAt: "2026-05-21T11:20:00Z",
    likes: 8,
    likedBy: ["user-2", "user-3"]
  },
  {
    id: "comment-2",
    postId: "post-1",
    authorId: "user-3",
    authorName: "Clara Amari",
    authorAvatar: "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=150&h=150&q=80",
    content: "The creamy background with charcoal text is extremely organic. I notice a significant reduction in eye strain when sitting with posts styled this way.",
    createdAt: "2026-05-21T15:40:00Z",
    likes: 4,
    likedBy: ["user-2"]
  },
  {
    id: "comment-3",
    postId: "post-1",
    authorId: "user-2",
    authorName: "Marcus Vance",
    authorAvatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=150&h=150&q=80",
    content: "Thanks, Elena and Clara! Yes, design is about subtraction and letting the high-quality text speak for itself.",
    createdAt: "2026-05-22T09:05:00Z",
    likes: 5,
    likedBy: ["user-1"]
  },
  {
    id: "comment-4",
    postId: "post-2",
    authorId: "user-2",
    authorName: "Marcus Vance",
    authorAvatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=150&h=150&q=80",
    content: "Caching first and running background syncing is a game-changer. It makes a blog feel like a natively installed productivity app.",
    createdAt: "2026-05-22T16:30:00Z",
    likes: 6,
    likedBy: ["user-1"]
  },
  {
    id: "comment-5",
    postId: "post-2",
    authorId: "user-3",
    authorName: "Clara Amari",
    authorAvatar: "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=150&h=150&q=80",
    content: "Great tips on gracefully degrading web services when network connection drifts. Essential knowledge for modern builders.",
    createdAt: "2026-05-22T19:10:00Z",
    likes: 3,
    likedBy: []
  },
  {
    id: "comment-6",
    postId: "post-3",
    authorId: "user-1",
    authorName: "Elena Rostova",
    authorAvatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&h=150&q=80",
    content: "Reclaiming deep focus work hours is essential. I've initiated a digital notification audit today because of this post!",
    createdAt: "2026-05-23T10:00:00Z",
    likes: 2,
    likedBy: ["user-3"]
  }
];

export const DEFAULT_COVER_IMAGES = [
  "https://images.unsplash.com/photo-1499750310107-5fef28a66643?auto=format&fit=crop&w=800&h=450&q=80",
  "https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?auto=format&fit=crop&w=800&h=450&q=80",
  "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=800&h=450&q=80",
  "https://images.unsplash.com/photo-1432821596592-e2c18b78144f?auto=format&fit=crop&w=800&h=450&q=80",
  "https://images.unsplash.com/photo-1501504905252-473c47e087f8?auto=format&fit=crop&w=800&h=450&q=80",
];

export const USER_AVATARS = [
  "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&h=150&q=80",
  "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=150&h=150&q=80",
  "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&h=150&q=80",
  "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&h=150&q=80",
  "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=150&h=150&q=80",
  "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=150&h=150&q=80",
];
