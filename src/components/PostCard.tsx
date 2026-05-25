import React from "react";
import { BlogPost, User } from "../types";
import { MessageSquare, Heart, Clock, Edit3, Trash2 } from "lucide-react";
import { motion } from "motion/react";

interface PostCardProps {
  key?: string | number;
  post: BlogPost;
  currentUser: User | null;
  onSelect: (postId: string) => void;
  onEdit: (e: React.MouseEvent, post: BlogPost) => void;
  onDelete: (e: React.MouseEvent, postId: string) => void;
  onLike: (e: React.MouseEvent, postId: string) => void;
}

const CATEGORY_STYLES: Record<string, string> = {
  Technology: "bg-[#1A1A1A]/5 text-[#1A1A1A] border-[#1A1A1A]/10",
  Design: "bg-[#1A1A1A] text-[#FDFCFB] border-[#1A1A1A]",
  Lifestyle: "bg-amber-50 text-amber-900 border-[#1A1A1A]/10",
  Writing: "bg-rose-50 text-rose-900 border-[#1A1A1A]/10",
  Travel: "bg-emerald-50 text-emerald-900 border-[#1A1A1A]/10",
  Health: "bg-[#F5F2EF] text-[#1A1A1A] border-[#1A1A1A]/10",
  Productivity: "bg-indigo-50 text-indigo-900 border-[#1A1A1A]/10",
};

export default function PostCard({
  post,
  currentUser,
  onSelect,
  onEdit,
  onDelete,
  onLike,
}: PostCardProps) {
  const isAuthor = currentUser?.id === post.authorId;
  const isLiked = currentUser ? post.likedBy?.includes(currentUser.id) : false;

  const formatDate = (dateStr: string) => {
    const d = new Date(dateStr);
    return d.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  };

  return (
    <motion.article
      layout
      onClick={() => onSelect(post.id)}
      id={`post-card-${post.id}`}
      className="group relative flex flex-col overflow-hidden rounded-none border border-[#1A1A1A]/10 bg-[#FDFCFB] shadow-none transition-all duration-300 hover:border-[#1A1A1A]/30 cursor-pointer"
    >
      {/* Blog Cover Image */}
      <div className="relative aspect-video w-full overflow-hidden bg-[#F5F2EF]">
        <img
          src={post.coverUrl}
          alt={post.title}
          referrerPolicy="no-referrer"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-102"
        />
        {/* Category Badge overlay */}
        <div className="absolute top-3 left-3">
          <span
            className={`inline-flex items-center rounded-none border px-2.5 py-0.5 text-[9px] uppercase tracking-widest font-sans font-bold shadow-none ${
              CATEGORY_STYLES[post.category] || "bg-[#FDFCFB] text-[#1A1A1A] border-[#1A1A1A]/10"
            }`}
          >
            {post.category}
          </span>
        </div>
      </div>

      {/* Blog Post Content */}
      <div className="flex flex-1 flex-col p-5">
        {/* Author Bio & Date */}
        <div className="flex items-center gap-2 mb-3">
          <img
            src={post.authorAvatar}
            alt={post.authorName}
            referrerPolicy="no-referrer"
            className="h-6 w-6 rounded-full object-cover ring-1 ring-[#1A1A1A]/10"
          />
          <div className="flex flex-wrap items-center gap-x-1.5 text-[10px] font-sans uppercase tracking-lighter text-[#1A1A1A]/50">
            <span className="font-bold text-[#1A1A1A]">{post.authorName}</span>
            <span className="opacity-40">•</span>
            <span>{formatDate(post.createdAt)}</span>
          </div>
        </div>

        {/* Title */}
        <h3 className="text-xl font-bold font-serif text-[#1A1A1A] leading-tight tracking-tight group-hover:underline transition duration-200 line-clamp-2">
          {post.title}
        </h3>

        {/* Excerpt */}
        <p className="mt-2 text-sm text-[#1A1A1A]/70 leading-relaxed font-serif line-clamp-2">
          {post.excerpt}
        </p>

        {/* Card Footer Widgets */}
        <div className="mt-auto pt-4 flex items-center justify-between border-t border-[#1A1A1A]/10 text-[10px] font-sans uppercase tracking-wider">
          {/* Left stats: Likes & Comments */}
          <div className="flex items-center gap-3 text-[#1A1A1A]/50">
            {/* Likes */}
            <button
              onClick={(e) => {
                e.stopPropagation();
                onLike(e, post.id);
              }}
              id={`post-like-btn-${post.id}`}
              className={`flex items-center gap-1.5 py-1 px-2 rounded-none border border-transparent transition-colors cursor-pointer ${
                isLiked 
                  ? "bg-[#1A1A1A]/5 text-[#1A1A1A] border-[#1A1A1A]/10 font-bold" 
                  : "hover:bg-[#1A1A1A]/5 hover:text-[#1A1A1A]"
              }`}
            >
              <Heart className={`h-3 w-3 transition ${isLiked ? "fill-[#1A1A1A] stroke-[#1A1A1A]" : ""}`} />
              <span>{post.likes}</span>
            </button>

            {/* Comments */}
            <div className="flex items-center gap-1 select-none py-1 px-1">
              <MessageSquare className="h-3 w-3" />
              <span>{post.commentsCount}</span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {/* Read Time Info */}
            <span className="flex items-center gap-1 text-[10px] font-mono opacity-50">
              <Clock className="h-2.5 w-2.5" />
              {post.readTime}
            </span>

            {/* Author Quick Controls */}
            {isAuthor && (
              <div className="flex items-center gap-1 pl-2 border-l border-[#1A1A1A]/10">
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    onEdit(e, post);
                  }}
                  title="Edit Post"
                  id={`edit-post-btn-${post.id}`}
                  className="p-1 rounded-none text-[#1A1A1A]/40 hover:text-[#1A1A1A] hover:bg-[#1A1A1A]/5 transition cursor-pointer"
                >
                  <Edit3 className="h-3 w-3" />
                </button>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    onDelete(e, post.id);
                  }}
                  title="Delete Post"
                  id={`delete-post-btn-${post.id}`}
                  className="p-1 rounded-none text-[#1A1A1A]/40 hover:text-red-600 hover:bg-red-50 transition cursor-pointer"
                >
                  <Trash2 className="h-3 w-3" />
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </motion.article>
  );
}
