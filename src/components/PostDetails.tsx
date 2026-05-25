import { BlogPost, Comment, User } from "../types";
import CommentSection from "./CommentSection";
import { ArrowLeft, Clock, Heart, Edit3, Trash2, Calendar, BookOpen } from "lucide-react";
import { motion } from "motion/react";

interface PostDetailsProps {
  post: BlogPost;
  comments: Comment[];
  currentUser: User | null;
  onBack: () => void;
  onEdit: (post: BlogPost) => void;
  onDelete: (postId: string) => void;
  onLike: (postId: string) => void;
  onAddComment: (content: string) => void;
  onDeleteComment: (commentId: string) => void;
  onLikeComment: (commentId: string) => void;
  onReqLogin: () => void;
}

export default function PostDetails({
  post,
  comments,
  currentUser,
  onBack,
  onEdit,
  onDelete,
  onLike,
  onAddComment,
  onDeleteComment,
  onLikeComment,
  onReqLogin,
}: PostDetailsProps) {
  const isAuthor = currentUser?.id === post.authorId;
  const isLiked = currentUser ? post.likedBy?.includes(currentUser.id) : false;

  const formatDate = (dateStr: string) => {
    const d = new Date(dateStr);
    return d.toLocaleDateString("en-US", {
      month: "long",
      day: "numeric",
      year: "numeric",
    });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ duration: 0.3 }}
      id={`post-detail-view-${post.id}`}
      className="max-w-3xl mx-auto px-4 sm:px-12 py-10 bg-[#FDFCFB] rounded-none border border-[#1A1A1A]/10 shadow-none"
    >
      {/* Navigation & Header Operations */}
      <div className="flex items-center justify-between pb-6 mb-6 border-b border-[#1A1A1A]/10 text-xs uppercase tracking-wider font-sans">
        <button
          onClick={onBack}
          id="back-to-articles-btn"
          className="inline-flex items-center gap-1.5 text-[#1A1A1A]/60 hover:text-[#1A1A1A] font-bold transition cursor-pointer"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Articles
        </button>

        {isAuthor && (
          <div className="flex items-center gap-2">
            <button
              onClick={() => onEdit(post)}
              id="detail-edit-post-btn"
              className="inline-flex items-center gap-1.5 rounded-none border border-[#1A1A1A]/20 bg-transparent px-3.5 py-1.5 text-[10px] font-bold uppercase tracking-widest text-[#1A1A1A] hover:bg-[#1A1A1A] hover:text-[#FDFCFB] transition cursor-pointer"
            >
              <Edit3 className="h-3.5 w-3.5" />
              Edit Prose
            </button>
            <button
              onClick={() => onDelete(post.id)}
              id="detail-delete-post-btn"
              className="inline-flex items-center gap-1.5 rounded-none border border-transparent bg-red-600 px-3.5 py-1.5 text-[10px] font-bold uppercase tracking-widest text-white hover:bg-red-700 transition cursor-pointer"
            >
              <Trash2 className="h-3.5 w-3.5" />
              Delete Art
            </button>
          </div>
        )}
      </div>

      {/* Hero Header Area */}
      <div className="space-y-4 mb-8">
        <div className="flex items-center gap-2 text-[10px] uppercase tracking-[0.2em] font-sans font-bold">
          <span className="inline-flex items-center rounded-none border border-[#1A1A1A]/30 px-3 py-0.5 text-[#1A1A1A] bg-transparent">
            {post.category}
          </span>
          <span className="text-[#1A1A1A]/30">•</span>
          <span className="text-[#1A1A1A]/60 font-mono flex items-center gap-1">
            <Clock className="h-3 w-3" />
            {post.readTime}
          </span>
        </div>

        <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold font-serif text-[#1A1A1A] tracking-tight leading-[0.95]">
          {post.title}
        </h1>

        {/* Written By Info Row */}
        <div className="flex items-center justify-between pt-4 border-t border-[#1A1A1A]/10 mt-6">
          <div className="flex items-center gap-3">
            <img
              src={post.authorAvatar}
              alt={post.authorName}
              referrerPolicy="no-referrer"
              className="h-10 w-10 rounded-full object-cover ring-2 ring-[#1A1A1A]/10"
            />
            <div>
              <p className="text-xs font-bold uppercase tracking-wider font-sans text-[#1A1A1A] leading-none">
                {post.authorName}
              </p>
              <p className="text-[10px] font-sans uppercase tracking-widest text-[#1A1A1A]/40 flex items-center gap-1 mt-1">
                <Calendar className="h-2.5 w-2.5" />
                Published {formatDate(post.createdAt)}
              </p>
            </div>
          </div>

          {/* Large Post Like interaction */}
          <button
            onClick={() => onLike(post.id)}
            id="detail-post-like-btn"
            className={`inline-flex items-center gap-1.5 rounded-none border border-[#1A1A1A]/15 px-4 py-2 text-[10px] font-sans uppercase tracking-widest font-bold cursor-pointer transition ${
              isLiked 
                ? "bg-[#1A1A1A] text-[#FDFCFB] border-[#1A1A1A]" 
                : "bg-transparent text-[#1A1A1A]/60 hover:text-[#1A1A1A] hover:bg-[#1A1A1A]/5"
            }`}
          >
            <Heart className={`h-3.5 w-3.5 transition ${isLiked ? "fill-current" : ""}`} />
            <span>{isLiked ? "Liked" : "Like Article"} • {post.likes}</span>
          </button>
        </div>
      </div>

      {/* Main Cover Photo */}
      <div className="relative aspect-video w-full rounded-none overflow-hidden border border-[#1A1A1A]/15 mb-8 bg-[#F5F2EF]">
        <img
          src={post.coverUrl}
          alt={post.title}
          referrerPolicy="no-referrer"
          className="h-full w-full object-cover"
        />
      </div>

      {/* HTML Excerpt as large blockquote */}
      {post.excerpt && (
        <div className="border-l-2 border-[#1A1A1A] pl-6 py-2 italic text-[#1A1A1A]/80 text-lg leading-relaxed mb-8 font-serif bg-transparent">
          "{post.excerpt}"
        </div>
      )}

      {/* Simulated Markdown Body Prose Content */}
      <div className="text-[#1A1A1A]/85 text-base sm:text-lg font-serif leading-relaxed space-y-6 border-b border-[#1A1A1A]/10 pb-10">
        {post.content.split("\n\n").map((para, i) => {
          // Render sub-headers
          if (para.startsWith("### ")) {
            return (
              <h3 key={i} className="text-xl font-bold font-serif text-[#1A1A1A] pt-4 leading-normal">
                {para.replace("### ", "")}
              </h3>
            );
          }
          if (para.startsWith("## ")) {
            return (
              <h2 key={i} className="text-2xl font-extrabold font-serif text-[#1A1A1A] pt-5 pr-2 border-b border-[#1A1A1A]/10 pb-1.5 flex items-center gap-1.5">
                {para.replace("## ", "")}
              </h2>
            );
          }
          // Render bullet list
          if (para.startsWith("* ") || para.startsWith("- ")) {
            return (
              <ul key={i} className="list-disc pl-6 space-y-2 py-1 my-2 text-[#1A1A1A]/80">
                {para.split("\n").map((li, j) => (
                  <li key={j}>{li.replace(/^[\*\-]\s+/, "")}</li>
                ))}
              </ul>
            );
          }
          // Default readable paragraphs
          return <p key={i} className="whitespace-pre-wrap">{para}</p>;
        })}
      </div>

      {/* Tags section under copy */}
      {post.tags && post.tags.length > 0 && (
        <div className="flex flex-wrap gap-1.5 pt-6">
          {post.tags.map((tag, idx) => (
            <span
              key={idx}
              className="inline-flex rounded-none bg-transparent border border-[#1A1A1A]/20 px-2.5 py-0.5 text-[10px] font-mono text-[#1A1A1A]/60 hover:border-[#1A1A1A] hover:text-[#1A1A1A] transition cursor-pointer"
            >
              #{tag}
            </span>
          ))}
        </div>
      )}

      {/* Integrated Interactive Discussion board */}
      <CommentSection
        postId={post.id}
        comments={comments}
        currentUser={currentUser}
        onAddComment={onAddComment}
        onDeleteComment={onDeleteComment}
        onLikeComment={onLikeComment}
        onReqLogin={onReqLogin}
      />
    </motion.div>
  );
}
