import React, { useState, useEffect } from "react";
import { BlogPost, Category, CATEGORIES, User } from "../types";
import { DEFAULT_COVER_IMAGES } from "../utils/initialData";
import { X, Image, BookOpen, Eye, Edit, Tag, Plus, Check } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface PostEditorProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (postData: {
    title: string;
    content: string;
    excerpt: string;
    coverUrl: string;
    category: Category;
    tags: string[];
  }) => void;
  currentUser: User;
  editingPost?: BlogPost | null;
}

export default function PostEditor({
  isOpen,
  onClose,
  onSave,
  currentUser,
  editingPost = null,
}: PostEditorProps) {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [excerpt, setExcerpt] = useState("");
  const [category, setCategory] = useState<Category>("Technology");
  const [coverUrl, setCoverUrl] = useState(DEFAULT_COVER_IMAGES[0]);
  const [tagsInput, setTagsInput] = useState("");
  const [activeTab, setActiveTab] = useState<"write" | "preview">("write");
  const [error, setError] = useState("");

  // Hydrate form if editing
  useEffect(() => {
    if (editingPost) {
      setTitle(editingPost.title);
      setContent(editingPost.content);
      setExcerpt(editingPost.excerpt);
      setCategory(editingPost.category as Category);
      setCoverUrl(editingPost.coverUrl);
      setTagsInput(editingPost.tags?.join(", ") || "");
    } else {
      // Clear form
      setTitle("");
      setContent("");
      setExcerpt("");
      setCategory("Technology");
      setCoverUrl(DEFAULT_COVER_IMAGES[0]);
      setTagsInput("");
    }
    setActiveTab("write");
    setError("");
  }, [editingPost, isOpen]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!title.trim()) {
      setError("Article title is required.");
      return;
    }
    if (!excerpt.trim()) {
      setError("A short summary or excerpt is required for card displays.");
      return;
    }
    if (!content.trim()) {
      setError("Article content cannot be empty.");
      return;
    }

    const processedTags = tagsInput
      .split(",")
      .map((tag) => tag.trim().replace(/#/g, ""))
      .filter((tag) => tag.length > 0);

    onSave({
      title: title.trim(),
      content: content.trim(),
      excerpt: excerpt.trim(),
      coverUrl,
      category,
      tags: processedTags,
    });
    
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Background overlay */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="absolute inset-0 bg-neutral-900/40 backdrop-blur-xs"
      />

      {/* Editor Box */}
      <motion.div
        initial={{ scale: 0.98, opacity: 0, y: 15 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.98, opacity: 0, y: 15 }}
        transition={{ type: "spring", duration: 0.4 }}
        id="post-editor-modal"
        className="relative w-full max-w-3xl overflow-hidden rounded-none border border-[#1A1A1A]/10 bg-[#FDFCFB] shadow-none z-10 flex flex-col max-h-[90vh]"
      >
        {/* Editor Header */}
        <div className="px-6 py-4 border-b border-[#1A1A1A]/10 flex items-center justify-between bg-[#F5F2EF]">
          <div>
            <h2 className="text-lg font-bold font-serif tracking-tight text-[#1A1A1A] flex items-center gap-2 uppercase">
              <BookOpen className="h-4 w-4 text-[#1A1A1A]" />
              {editingPost ? "Edit Blog Article" : "Compose New Article"}
            </h2>
            <p className="text-[10px] uppercase font-sans tracking-wide text-[#1A1A1A]/40 mt-0.5">
              Publishing as <span className="font-bold text-[#1A1A1A]">{currentUser.name}</span>
            </p>
          </div>
          <button
            onClick={onClose}
            id="close-editor-btn"
            className="rounded-none p-1.5 text-[#1A1A1A]/30 hover:bg-[#1A1A1A]/5 hover:text-[#1A1A1A] transition cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Workspace controls / Tabs */}
        <div className="px-6 py-2 border-b border-[#1A1A1A]/10 bg-[#FDFCFB]/50 flex items-center justify-between text-xs font-semibold">
          <div className="flex gap-2">
            <button
              onClick={() => setActiveTab("write")}
              id="editor-write-tab"
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-none font-sans uppercase tracking-wider text-[10px] transition duration-150 cursor-pointer border ${
                activeTab === "write"
                  ? "bg-[#1A1A1A] text-[#FDFCFB] border-[#1A1A1A] font-bold"
                  : "text-[#1A1A1A]/60 border-transparent hover:text-[#1A1A1A] hover:bg-[#1A1A1A]/5"
              }`}
            >
              <Edit className="h-3.5 w-3.5" />
              Compose
            </button>
            <button
              disabled={!title && !content}
              onClick={() => setActiveTab("preview")}
              id="editor-preview-tab"
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-none font-sans uppercase tracking-wider text-[10px] transition duration-150 cursor-pointer border disabled:opacity-50 disabled:cursor-not-allowed ${
                activeTab === "preview"
                  ? "bg-[#1A1A1A] text-[#FDFCFB] border-[#1A1A1A] font-bold"
                  : "text-[#1A1A1A]/60 border-transparent hover:text-[#1A1A1A] hover:bg-[#1A1A1A]/5"
              }`}
            >
              <Eye className="h-3.5 w-3.5" />
              Live Preview
            </button>
          </div>

          <span className="text-[#1A1A1A]/40 font-serif font-normal italic text-[11px] hidden sm:inline">
            Drafting in raw text / simple markdown formatting
          </span>
        </div>

        {error && (
          <div id="editor-error-box" className="mx-6 mt-4 rounded-none bg-red-50 p-3 text-xs font-bold text-red-600 border border-red-200">
            {error}
          </div>
        )}

        {/* Primary Workspace Scroll Area */}
        <div className="flex-1 overflow-y-auto p-6 bg-[#FDFCFB]">
          <AnimatePresence mode="wait">
            {activeTab === "write" ? (
              <motion.form
                key="write-panel"
                initial={{ opacity: 0, y: 5 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -5 }}
                onSubmit={handleSubmit}
                className="space-y-5"
              >
                {/* Banner / Cover Picker */}
                <div>
                  <label className="block text-[10px] font-bold text-[#1A1A1A]/60 uppercase tracking-widest mb-2">
                    Header Banner Image
                  </label>
                  <div className="flex gap-4">
                    <div className="h-20 w-32 rounded-none overflow-hidden border border-[#1A1A1A]/10 bg-[#F5F2EF] shrink-0">
                      <img src={coverUrl} alt="Cover preview" className="h-full w-full object-cover" referrerpolicy="no-referrer" />
                    </div>
                    <div className="flex-1 space-y-2">
                      <div className="flex flex-wrap gap-2">
                        {DEFAULT_COVER_IMAGES.map((img, idx) => (
                          <button
                            key={idx}
                            type="button"
                            onClick={() => setCoverUrl(img)}
                            className={`h-8 w-14 rounded-none overflow-hidden border transition-all duration-200 ${
                              coverUrl === img 
                                ? "ring-2 ring-[#1A1A1A] scale-105 border-transparent" 
                                : "border-[#1A1A1A]/20 opacity-70 hover:opacity-100"
                            }`}
                          >
                            <img src={img} alt="preset thumbnail" className="h-full w-full object-cover" referrerpolicy="no-referrer" />
                          </button>
                        ))}
                      </div>
                      <div className="relative">
                        <Image className="absolute left-2.5 top-2 h-3.5 w-3.5 text-[#1A1A1A]/30" />
                        <input
                          type="text"
                          value={coverUrl}
                          onChange={(e) => setCoverUrl(e.target.value)}
                          placeholder="Or paste a custom image URL..."
                          id="custom-cover-input"
                          className="w-full rounded-none border border-[#1A1A1A]/20 bg-transparent py-1.5 pl-8 pr-3 text-xs outline-hidden focus:border-[#1A1A1A] transition text-[#1A1A1A]"
                        />
                      </div>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {/* Category dropdown */}
                  <div>
                    <label className="block text-[10px] font-bold text-[#1A1A1A]/60 uppercase tracking-widest mb-1.5">
                      Category
                    </label>
                    <select
                      value={category}
                      onChange={(e) => setCategory(e.target.value as Category)}
                      id="editor-category-select"
                      className="w-full rounded-none border border-[#1A1A1A]/20 px-3 py-2.5 text-xs bg-transparent uppercase tracking-wider font-sans font-bold outline-hidden focus:border-[#1A1A1A] transition cursor-pointer text-[#1A1A1A]"
                    >
                      {CATEGORIES.map((cat) => (
                        <option key={cat} value={cat}>
                          {cat}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Tags input */}
                  <div>
                    <label className="block text-[10px] font-bold text-[#1A1A1A]/60 uppercase tracking-widest mb-1.5">
                      Tags (Comma separated)
                    </label>
                    <div className="relative">
                      <Tag className="absolute left-3 top-3 h-4 w-4 text-[#1A1A1A]/30" />
                      <input
                        type="text"
                        value={tagsInput}
                        onChange={(e) => setTagsInput(e.target.value)}
                        placeholder="E.g. Philosophy, Art, Masonry"
                        id="editor-tags-input"
                        className="w-full rounded-none border border-[#1A1A1A]/20 bg-transparent py-2.5 pl-10 pr-4 text-xs tracking-wide focus:border-[#1A1A1A] transition text-[#1A1A1A]"
                      />
                    </div>
                  </div>
                </div>

                {/* Post Title */}
                <div>
                  <label className="block text-[10px] font-bold text-[#1A1A1A]/60 uppercase tracking-widest mb-1.5">
                    Article Title
                  </label>
                  <input
                    type="text"
                    required
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="Enter an eye-catching headline..."
                    id="editor-title-input"
                    className="w-full rounded-none font-serif text-[#1A1A1A] border border-[#1A1A1A]/20 bg-transparent px-3.5 py-2.5 text-lg md:text-xl font-bold outline-hidden focus:border-[#1A1A1A] transition placeholder:font-sans placeholder:font-normal placeholder:opacity-50"
                  />
                </div>

                {/* Excerpt */}
                <div>
                  <label className="block text-[10px] font-bold text-[#1A1A1A]/60 uppercase tracking-widest mb-1.5">
                    Card Short Excerpt
                  </label>
                  <input
                    type="text"
                    required
                    value={excerpt}
                    onChange={(e) => setExcerpt(e.target.value)}
                    placeholder="Provide a neat 1-2 sentence summary for readers browsing cards..."
                    id="editor-excerpt-input"
                    className="w-full rounded-none font-serif text-sm border border-[#1A1A1A]/20 bg-transparent px-3.5 py-2.5 text-[#1A1A1A]/80 outline-hidden focus:border-[#1A1A1A] transition placeholder:font-sans placeholder:text-xs"
                  />
                </div>

                {/* Content Textarea */}
                <div>
                  <label className="block text-[10px] font-bold text-[#1A1A1A]/60 uppercase tracking-widest mb-1.5">
                    Body Prose Content
                  </label>
                  <textarea
                    required
                    value={content}
                    onChange={(e) => setContent(e.target.value)}
                    rows={12}
                    placeholder="Draft your story with organic detail. You can use standard formatting or split paragraphs with empty lines for clean visual breathing space."
                    id="editor-content-textarea"
                    className="w-full rounded-none font-serif text-[#1A1A1A] border border-[#1A1A1A]/20 bg-transparent px-4 py-3 text-sm leading-relaxed outline-hidden focus:border-[#1A1A1A] transition h-64"
                  />
                </div>
              </motion.form>
            ) : (
              <motion.div
                key="preview-panel"
                initial={{ opacity: 0, y: 5 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -5 }}
                className="prose max-w-none text-[#1A1A1A]/80 font-serif"
              >
                {/* Banner Header Image */}
                <div className="relative aspect-video w-full rounded-none overflow-hidden border border-[#1A1A1A]/10 mb-6 bg-[#F5F2EF]">
                  <img src={coverUrl} alt="Cover preview" className="w-full h-full object-cover" referrerpolicy="no-referrer" />
                  <div className="absolute top-4 left-4">
                    <span className="inline-flex rounded-none bg-[#1A1A1A] border border-[#1A1A1A] px-2.5 py-1 text-[9px] uppercase tracking-widest font-sans font-bold text-[#FDFCFB]">
                      {category}
                    </span>
                  </div>
                </div>

                {/* Preview Typography */}
                <h1 className="text-3xl font-extrabold font-serif text-[#1A1A1A] tracking-tight leading-tight">
                  {title || "Untitled Article"}
                </h1>

                {excerpt && (
                  <p className="text-lg text-[#1A1A1A]/70 italic mt-3 border-l-2 border-[#1A1A1A] pl-4 leading-relaxed font-serif">
                    "{excerpt}"
                  </p>
                )}

                {/* Tags */}
                {tagsInput && (
                  <div className="flex flex-wrap gap-1.5 mt-3">
                    {tagsInput.split(",").map((t, idx) => {
                      const trimmed = t.trim().replaceAll("#", "");
                      return trimmed ? (
                        <span key={idx} className="bg-transparent text-[#1A1A1A]/50 border border-[#1A1A1A]/20 text-[9px] uppercase font-bold tracking-widest px-2 py-0.5 rounded-none font-sans">
                          #{trimmed}
                        </span>
                      ) : null;
                    })}
                  </div>
                )}

                {/* Simulated Content Formatting */}
                <div className="mt-6 border-t border-[#1A1A1A]/10 pt-6 text-base font-serif text-[#1A1A1A]/80 leading-relaxed space-y-4 white-space-pre-wrap">
                  {content ? (
                    content.split("\n\n").map((para, i) => {
                      if (para.startsWith("### ")) {
                        return (
                          <h3 key={i} className="text-lg font-bold text-[#1A1A1A] pt-3 flex items-center gap-1.5">
                            {para.replace("### ", "")}
                          </h3>
                        );
                      }
                      if (para.startsWith("## ")) {
                        return (
                          <h2 key={i} className="text-xl font-bold text-[#1A1A1A] pt-4 pb-1 border-b border-[#1A1A1A]/10">
                            {para.replace("## ", "")}
                          </h2>
                        );
                      }
                      if (para.startsWith("* ") || para.startsWith("- ")) {
                        return (
                          <ul key={i} className="list-disc pl-5 space-y-1 my-2">
                            {para.split("\n").map((li, j) => (
                              <li key={j}>{li.replace(/^[\*\-]\s+/, "")}</li>
                            ))}
                          </ul>
                        );
                      }
                      return <p key={i}>{para}</p>;
                    })
                  ) : (
                    <p className="text-[#1A1A1A]/40 italic">No content drafted yet...</p>
                  )}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Editor Footer Action Triggers */}
        {activeTab === "write" && (
          <div className="px-6 py-4 border-t border-[#1A1A1A]/10 bg-[#F5F2EF] flex items-center justify-end gap-3 shrink-0">
            <button
              onClick={onClose}
              type="button"
              id="cancel-compose-btn"
              className="px-4 py-2 rounded-none border border-[#1A1A1A]/20 text-[#1A1A1A]/60 font-sans text-xs font-bold uppercase tracking-widest hover:bg-[#1A1A1A]/5 hover:text-[#1A1A1A] transition cursor-pointer"
            >
              Cancel
            </button>
            <button
              onClick={handleSubmit}
              id="publish-compose-btn"
              className="px-5 py-2 rounded-none bg-[#1A1A1A] text-[#FDFCFB] border border-[#1A1A1A] font-sans text-xs font-bold uppercase tracking-widest hover:bg-transparent hover:text-[#1A1A1A] transition flex items-center gap-1.5 cursor-pointer shadow-xs"
            >
              <Check className="h-4 w-4" />
              {editingPost ? "Update Changes" : "Publish Article"}
            </button>
          </div>
        )}
      </motion.div>
    </div>
  );
}
