import React, { useState } from "react";
import { Comment, User } from "../types";
import { Send, Trash2, Heart, MessageSquare, LogIn } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface CommentSectionProps {
  postId: string;
  comments: Comment[];
  currentUser: User | null;
  onAddComment: (content: string) => void;
  onDeleteComment: (commentId: string) => void;
  onLikeComment: (commentId: string) => void;
  onReqLogin: () => void;
}

export default function CommentSection({
  postId,
  comments,
  currentUser,
  onAddComment,
  onDeleteComment,
  onLikeComment,
  onReqLogin,
}: CommentSectionProps) {
  const [commentContent, setCommentContent] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!currentUser) {
      onReqLogin();
      return;
    }

    if (!commentContent.trim()) {
      setError("Comment text cannot be blank.");
      return;
    }

    onAddComment(commentContent.trim());
    setCommentContent("");
  };

  const formatDate = (dateStr: string) => {
    const d = new Date(dateStr);
    // If invalid or very recent, say Just Now
    const diff = Date.now() - d.getTime();
    if (diff < 60000) return "Just now";
    if (diff < 3600000) return `${Math.floor(diff / 60000)}m ago`;
    if (diff < 86400000) return `${Math.floor(diff / 3600000)}h ago`;
    
    return d.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  return (
    <div id="comments-container" className="pt-8 border-t border-[#1A1A1A]/10 mt-10">
      <div className="flex items-center gap-2 mb-6 uppercase tracking-[0.2em]">
        <MessageSquare className="h-4 w-4 text-[#1A1A1A]" />
        <h3 className="text-xs font-black text-[#1A1A1A] font-sans">
          Discussion Thread ({comments.length})
        </h3>
      </div>

      {/* Write a comment */}
      <div className="mb-8">
        {currentUser ? (
          <form onSubmit={handleSubmit} className="flex gap-4">
            <img
              src={currentUser.avatar}
              alt={currentUser.name}
              referrerPolicy="no-referrer"
              className="h-9 w-9 rounded-full object-cover shrink-0 ring-1 ring-[#1A1A1A]/10"
            />
            <div className="flex-1 space-y-2">
              <textarea
                value={commentContent}
                onChange={(e) => {
                  setCommentContent(e.target.value);
                  setError("");
                }}
                rows={3}
                placeholder="Share your thoughts on this story..."
                id="comment-textarea-input"
                className="w-full rounded-none border border-[#1A1A1A]/20 bg-transparent p-3 text-sm leading-relaxed outline-hidden focus:border-[#1A1A1A] transition text-[#1A1A1A]/90 font-serif placeholder:font-sans placeholder:text-xs"
              />
              {error && (
                <p id="comment-error-msg" className="text-xs font-bold text-red-600 italic">
                  {error}
                </p>
              )}
              <div className="flex justify-between items-center font-sans">
                <span className="text-[10px] uppercase tracking-wider text-[#1A1A1A]/50 font-medium">
                  Author: <span className="font-bold text-[#1A1A1A]">@{currentUser.username}</span>
                </span>
                <button
                  type="submit"
                  id="submit-comment-btn"
                  className="rounded-none bg-[#1A1A1A] text-[#FDFCFB] border border-[#1A1A1A] px-4 py-2 text-[10px] font-bold uppercase tracking-widest hover:bg-transparent hover:text-[#1A1A1A] transition flex items-center gap-1.5 cursor-pointer shadow-xs"
                >
                  <Send className="h-3 w-3" />
                  Post Thought
                </button>
              </div>
            </div>
          </form>
        ) : (
          <div className="rounded-none border border-dashed border-[#1A1A1A]/20 bg-[#F5F2EF] px-6 py-6 text-center">
            <p className="text-sm text-[#1A1A1A]/70 font-serif">
              Want to join the conversation? Log in to leave a reply.
            </p>
            <button
              onClick={onReqLogin}
              id="comments-login-cta-btn"
              className="mt-3 inline-flex items-center gap-1.5 rounded-none bg-[#1A1A1A] border border-[#1A1A1A] px-4 py-2 text-[10px] font-bold uppercase tracking-widest text-[#FDFCFB] hover:bg-transparent hover:text-[#1A1A1A] transition cursor-pointer shadow-xs"
            >
              <LogIn className="h-3.5 w-3.5" />
              Sign in to Reply
            </button>
          </div>
        )}
      </div>

      {/* Discussion List */}
      <div className="space-y-4">
        <AnimatePresence initial={false}>
          {comments.length > 0 ? (
            comments.map((comment) => {
              const isCommentLiked = currentUser ? comment.likedBy?.includes(currentUser.id) : false;
              const isCommentAuthor = currentUser?.id === comment.authorId;
              
              return (
                <motion.div
                  key={comment.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  id={`comment-item-${comment.id}`}
                  className="flex gap-4 p-4 rounded-none border border-[#1A1A1A]/10 bg-[#F5F2EF] transition duration-150"
                >
                  <img
                    src={comment.authorAvatar}
                    alt={comment.authorName}
                    referrerPolicy="no-referrer"
                    className="h-8 w-8 rounded-full object-cover ring-1 ring-[#1A1A1A]/10"
                  />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-1 mb-1 font-sans">
                      <div className="flex flex-wrap items-center gap-x-1.5 text-[10px] text-[#1A1A1A]/50 uppercase tracking-wide">
                        <span className="font-bold text-[#1A1A1A]">{comment.authorName}</span>
                        <span className="opacity-40">•</span>
                        <span>{formatDate(comment.createdAt)}</span>
                      </div>

                      {isCommentAuthor && (
                        <button
                          onClick={() => onDeleteComment(comment.id)}
                          title="Delete reaction"
                          id={`delete-comment-${comment.id}`}
                          className="p-1 rounded-none text-[#1A1A1A]/40 hover:text-red-600 hover:bg-neutral-200 transition cursor-pointer"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      )}
                    </div>
                    
                    <p className="text-sm text-[#1A1A1A]/80 leading-relaxed font-serif pr-4">
                      {comment.content}
                    </p>

                    <div className="flex items-center gap-2 mt-3 text-[10px] font-sans uppercase tracking-wider">
                      <button
                        onClick={() => onLikeComment(comment.id)}
                        id={`like-comment-${comment.id}`}
                        className={`inline-flex items-center gap-1 py-0.5 px-2 rounded-none border border-transparent transition-colors cursor-pointer ${
                          isCommentLiked 
                            ? "bg-[#1A1A1A]/5 text-[#1A1A1A] border-[#1A1A1A]/10 font-bold" 
                            : "hover:bg-[#1A1A1A]/5 text-[#1A1A1A]/50 hover:text-[#1A1A1A]"
                        }`}
                      >
                        <Heart className={`h-2.5 w-2.5 ${isCommentLiked ? "fill-current" : ""}`} />
                        <span>{comment.likes}</span>
                      </button>
                    </div>
                  </div>
                </motion.div>
              );
            })
          ) : (
            <div id="no-comments-fallback" className="py-8 text-center text-xs text-[#1A1A1A]/40 font-serif italic">
              No comments posted yet. Be the first to share your perspective!
            </div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
