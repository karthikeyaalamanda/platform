export interface User {
  id: string;
  username: string;
  email: string;
  name: string;
  avatar: string;
  createdAt: string;
}

export interface BlogPost {
  id: string;
  title: string;
  content: string;
  excerpt: string;
  coverUrl: string;
  authorId: string;
  authorName: string;
  authorAvatar: string;
  category: string;
  tags: string[];
  createdAt: string;
  readTime: string;
  likes: number;
  likedBy: string[]; // User IDs who liked the post
  commentsCount: number;
}

export interface Comment {
  id: string;
  postId: string;
  authorId: string;
  authorName: string;
  authorAvatar: string;
  content: string;
  createdAt: string;
  likes: number;
  likedBy: string[]; // User IDs who liked the comment
}

export type Category = "Technology" | "Design" | "Lifestyle" | "Writing" | "Travel" | "Health" | "Productivity";

export const CATEGORIES: Category[] = [
  "Technology",
  "Design",
  "Lifestyle",
  "Writing",
  "Travel",
  "Health",
  "Productivity",
];
