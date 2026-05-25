import React, { useState, useEffect } from "react";
import { BlogPost, Comment, Category, CATEGORIES, User } from "./types";
import { SAMPLE_POSTS, SAMPLE_COMMENTS, SAMPLE_USERS } from "./utils/initialData";
import Navbar from "./components/Navbar";
import PostCard from "./components/PostCard";
import PostDetails from "./components/PostDetails";
import PostEditor from "./components/PostEditor";
import AuthModal from "./components/AuthModal";
import { motion, AnimatePresence } from "motion/react";
import { BookOpen, Sparkles, Filter, ChevronRight, PenTool, CheckCircle, RefreshCw } from "lucide-react";

export default function App() {
  // --- STATE DECLARATIONS ---
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [comments, setComments] = useState<Comment[]>([]);
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  
  const [selectedPostId, setSelectedPostId] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<"All" | Category>("All");

  // Dialog Controls
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [authModalInitialMode, setAuthModalInitialMode] = useState<"login" | "register">("login");
  const [postEditorOpen, setPostEditorOpen] = useState(false);
  const [editingPost, setEditingPost] = useState<BlogPost | null>(null);

  // Quick system notification
  const [alertMsg, setAlertMsg] = useState<{ text: string; type: "success" | "info" } | null>(null);

  // --- LOCAL STORAGE HYDRATION ---
  useEffect(() => {
    // 1. Hydrate Users
    const savedUsers = localStorage.getItem("blog_users");
    if (!savedUsers) {
      localStorage.setItem("blog_users", JSON.stringify(SAMPLE_USERS));
    }

    // 2. Hydrate Posts
    const savedPosts = localStorage.getItem("blog_posts");
    if (savedPosts) {
      setPosts(JSON.parse(savedPosts));
    } else {
      localStorage.setItem("blog_posts", JSON.stringify(SAMPLE_POSTS));
      setPosts(SAMPLE_POSTS);
    }

    // 3. Hydrate Comments
    const savedComments = localStorage.getItem("blog_comments");
    if (savedComments) {
      setComments(JSON.parse(savedComments));
    } else {
      localStorage.setItem("blog_comments", JSON.stringify(SAMPLE_COMMENTS));
      setComments(SAMPLE_COMMENTS);
    }

    // 4. Hydrate Active Active User
    const savedCurrentUser = localStorage.getItem("blog_current_user");
    if (savedCurrentUser) {
      setCurrentUser(JSON.parse(savedCurrentUser));
    }
  }, []);

  // Show dynamic self-dismissing alerts
  const showAlert = (text: string, type: "success" | "info" = "success") => {
    setAlertMsg({ text, type });
    setTimeout(() => {
      setAlertMsg(null);
    }, 4000);
  };

  // --- ACTIONS ---

  // User Auth triggers
  const handleAuthSuccess = (user: User) => {
    setCurrentUser(user);
    showAlert(`Successfully logged in as @${user.username}!`, "success");
  };

  const handleLogout = () => {
    localStorage.removeItem("blog_current_user");
    setCurrentUser(null);
    showAlert("Logged out successfully.", "info");
  };

  const handleOpenAuth = (mode: "login" | "register" = "login") => {
    setAuthModalInitialMode(mode);
    setAuthModalOpen(true);
  };

  const handleOpenCompose = () => {
    setEditingPost(null);
    setPostEditorOpen(true);
  };

  const handleOpenEdit = (post: BlogPost) => {
    setEditingPost(post);
    setPostEditorOpen(true);
  };

  // Like or unlike a post
  const handleLikePost = (e: React.MouseEvent | null, postId: string) => {
    if (e) e.stopPropagation();

    if (!currentUser) {
      handleOpenAuth("login");
      return;
    }

    const updatedPosts = posts.map((post) => {
      if (post.id === postId) {
        const likedBy = post.likedBy || [];
        const isAlreadyLiked = likedBy.includes(currentUser.id);
        
        let newLikedBy;
        if (isAlreadyLiked) {
          newLikedBy = likedBy.filter((uid) => uid !== currentUser.id);
        } else {
          newLikedBy = [...likedBy, currentUser.id];
        }

        return {
          ...post,
          likes: isAlreadyLiked ? post.likes - 1 : post.likes + 1,
          likedBy: newLikedBy,
        };
      }
      return post;
    });

    setPosts(updatedPosts);
    localStorage.setItem("blog_posts", JSON.stringify(updatedPosts));
  };

  // Delete an article
  const handleDeletePost = (postId: string) => {
    if (!window.confirm("Are you certain you wish to delete this article? All related comments will be lost.")) {
      return;
    }

    const filteredPosts = posts.filter((p) => p.id !== postId);
    setPosts(filteredPosts);
    localStorage.setItem("blog_posts", JSON.stringify(filteredPosts));

    // Also remove comments corresponding to this post
    const filteredComments = comments.filter((c) => c.postId !== postId);
    setComments(filteredComments);
    localStorage.setItem("blog_comments", JSON.stringify(filteredComments));

    if (selectedPostId === postId) {
      setSelectedPostId(null);
    }
    showAlert("Article deleted successfully.", "info");
  };

  // Save (Create or Update) post
  const handleSavePost = (data: {
    title: string;
    content: string;
    excerpt: string;
    coverUrl: string;
    category: Category;
    tags: string[];
  }) => {
    if (!currentUser) return;

    if (editingPost) {
      // Edit Post Flow
      const updatedPosts = posts.map((p) => {
        if (p.id === editingPost.id) {
          return {
            ...p,
            title: data.title,
            content: data.content,
            excerpt: data.excerpt,
            coverUrl: data.coverUrl,
            category: data.category,
            tags: data.tags,
            // maintain author and metrics
          };
        }
        return p;
      });

      setPosts(updatedPosts);
      localStorage.setItem("blog_posts", JSON.stringify(updatedPosts));
      showAlert("Changes applied to article successfully!", "success");
    } else {
      // Create Post Flow
      const wordsCount = data.content.trim().split(/\s+/).length;
      const readMinutes = Math.max(1, Math.ceil(wordsCount / 220)); // simulated estimation

      const newPost: BlogPost = {
        id: `post-${Date.now()}`,
        title: data.title,
        content: data.content,
        excerpt: data.excerpt,
        coverUrl: data.coverUrl,
        authorId: currentUser.id,
        authorName: currentUser.name,
        authorAvatar: currentUser.avatar,
        category: data.category,
        tags: data.tags,
        createdAt: new Date().toISOString(),
        readTime: `${readMinutes} min read`,
        likes: 0,
        likedBy: [],
        commentsCount: 0,
      };

      const revisedPosts = [newPost, ...posts];
      setPosts(revisedPosts);
      localStorage.setItem("blog_posts", JSON.stringify(revisedPosts));
      showAlert("Your article has been published successfully!", "success");
    }
  };

  // Comment CRUD Operations
  const handleAddComment = (contentStr: string) => {
    if (!currentUser || !selectedPostId) return;

    const newComment: Comment = {
      id: `comment-${Date.now()}`,
      postId: selectedPostId,
      authorId: currentUser.id,
      authorName: currentUser.name,
      authorAvatar: currentUser.avatar,
      content: contentStr,
      createdAt: new Date().toISOString(),
      likes: 0,
      likedBy: [],
    };

    const revisedComments = [newComment, ...comments];
    setComments(revisedComments);
    localStorage.setItem("blog_comments", JSON.stringify(revisedComments));

    // Increment comment stats inside post card structure
    const updatedPosts = posts.map((p) => {
      if (p.id === selectedPostId) {
        return {
          ...p,
          commentsCount: (p.commentsCount || 0) + 1,
        };
      }
      return p;
    });
    setPosts(updatedPosts);
    localStorage.setItem("blog_posts", JSON.stringify(updatedPosts));
    showAlert("Review comment published!");
  };

  const handleDeleteComment = (commentId: string) => {
    const commentToDelete = comments.find((c) => c.id === commentId);
    if (!commentToDelete) return;

    const filteredComments = comments.filter((c) => c.id !== commentId);
    setComments(filteredComments);
    localStorage.setItem("blog_comments", JSON.stringify(filteredComments));

    // Decrement stats
    const updatedPosts = posts.map((p) => {
      if (p.id === commentToDelete.postId) {
        return {
          ...p,
          commentsCount: Math.max(0, (p.commentsCount || 1) - 1),
        };
      }
      return p;
    });
    setPosts(updatedPosts);
    localStorage.setItem("blog_posts", JSON.stringify(updatedPosts));
    showAlert("Review comment removed.");
  };

  const handleLikeComment = (commentId: string) => {
    if (!currentUser) {
      handleOpenAuth("login");
      return;
    }

    const updatedComments = comments.map((c) => {
      if (c.id === commentId) {
        const likedBy = c.likedBy || [];
        const isLiked = likedBy.includes(currentUser.id);
        
        let newLikedBy;
        if (isLiked) {
          newLikedBy = likedBy.filter((id) => id !== currentUser.id);
        } else {
          newLikedBy = [...likedBy, currentUser.id];
        }

        return {
          ...c,
          likes: isLiked ? c.likes - 1 : c.likes + 1,
          likedBy: newLikedBy,
        };
      }
      return c;
    });

    setComments(updatedComments);
    localStorage.setItem("blog_comments", JSON.stringify(updatedComments));
  };

  // Reset localStorage to clear state and recover default sample articles
  const handleResetData = () => {
    if (window.confirm("Restore factory default articles & comments? Your local additions will be cleared.")) {
      localStorage.removeItem("blog_posts");
      localStorage.removeItem("blog_comments");
      localStorage.removeItem("blog_users");
      localStorage.removeItem("blog_current_user");

      setPosts(SAMPLE_POSTS);
      setComments(SAMPLE_COMMENTS);
      setCurrentUser(null);
      setSelectedPostId(null);
      setSelectedCategory("All");
      setSearchQuery("");
      showAlert("Platform data restored cleanly.", "success");
    }
  };

  // --- FILTERS & INTERMEDIATE RENDER STATE ---

  const activePost = posts.find((p) => p.id === selectedPostId);

  // Filter posts by category and search strings
  const filteredPostsList = posts.filter((post) => {
    const matchesCategory = selectedCategory === "All" || post.category === selectedCategory;
    
    const query = searchQuery.trim().toLowerCase();
    if (!query) return matchesCategory;

    const matchesSearch =
      post.title.toLowerCase().includes(query) ||
      post.excerpt.toLowerCase().includes(query) ||
      post.content.toLowerCase().includes(query) ||
      post.tags.some((tag) => tag.toLowerCase().includes(query));

    return matchesCategory && matchesSearch;
  });

  const activePostArticlesComments = comments
    .filter((c) => c.postId === selectedPostId)
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());

  return (
    <div className="min-h-screen bg-[#FDFCFB] flex flex-col font-sans text-[#1A1A1A]">
      
      {/* Universal Dynamic Navbar */}
      <Navbar
        currentUser={currentUser}
        searchQuery={searchQuery}
        onSearchChange={(q) => {
          setSearchQuery(q);
          if (selectedPostId) setSelectedPostId(null); // return to lists on search typing
        }}
        selectedCategory={selectedCategory}
        onCategoryChange={(cat) => {
          setSelectedCategory(cat);
          if (selectedPostId) setSelectedPostId(null); // return to lists on category switch
        }}
        onOpenAuth={() => handleOpenAuth("login")}
        onOpenCompose={handleOpenCompose}
        onLogout={handleLogout}
      />

      {/* Persistent global notice alert */}
      <AnimatePresence>
        {alertMsg && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            theme-type={alertMsg.type}
            className="fixed top-20 right-4 z-50 rounded-none border border-[#1A1A1A] p-4 text-xs font-bold font-sans uppercase tracking-wider shadow-none text-[#FDFCFB] max-w-sm flex items-center gap-2"
            style={{
              backgroundColor: "#1A1A1A",
            }}
          >
            <CheckCircle className="h-4 w-4 shrink-0 text-[#F5F2EF]" />
            <span>{alertMsg.text}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Container Content */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <AnimatePresence mode="wait">
          
          {/* Detailed Read View */}
          {selectedPostId && activePost ? (
            <motion.div
              key="post-detail"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
            >
              <PostDetails
                post={activePost}
                comments={activePostArticlesComments}
                currentUser={currentUser}
                onBack={() => setSelectedPostId(null)}
                onEdit={handleOpenEdit}
                onDelete={handleDeletePost}
                onLike={(id) => handleLikePost(null, id)}
                onAddComment={handleAddComment}
                onDeleteComment={handleDeleteComment}
                onLikeComment={handleLikeComment}
                onReqLogin={() => handleOpenAuth("login")}
              />
            </motion.div>
          ) : (
            /* Dashboard List View */
            <motion.div
              key="post-dashboard"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="space-y-10"
            >
              
              {/* Category buttons fast switcher row */}
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b border-[#1A1A1A]/10 pb-6">
                <div>
                  <h1 className="text-3xl font-black tracking-tight text-[#1A1A1A] font-serif uppercase">
                    {selectedCategory === "All" ? "Featured Stories" : `${selectedCategory} Articles`}
                  </h1>
                  <p className="text-xs text-[#1A1A1A]/60 font-sans tracking-wide uppercase mt-1">
                    Showing {filteredPostsList.length} total write-ups {searchQuery && `matching "${searchQuery}"`}
                  </p>
                </div>

                <div className="flex flex-wrap gap-1.5 py-1">
                  <button
                    onClick={() => setSelectedCategory("All")}
                    id="cat-filter-all"
                    className={`px-3 py-1.5 rounded-none text-[10px] font-bold uppercase tracking-widest transition duration-150 border cursor-pointer ${
                      selectedCategory === "All"
                        ? "bg-[#1A1A1A] text-[#FDFCFB] border-[#1A1A1A]"
                        : "bg-transparent text-[#1A1A1A]/60 border-[#1A1A1A]/10 hover:bg-[#1A1A1A]/5 hover:text-[#1A1A1A]"
                    }`}
                  >
                    All
                  </button>
                  {CATEGORIES.map((cat) => (
                    <button
                      key={cat}
                      onClick={() => setSelectedCategory(cat)}
                      id={`cat-filter-${cat.toLowerCase()}`}
                      className={`px-3 py-1.5 rounded-none text-[10px] font-bold uppercase tracking-widest transition duration-150 border cursor-pointer ${
                        selectedCategory === cat
                          ? "bg-[#1A1A1A] text-[#FDFCFB] border-[#1A1A1A]"
                          : "bg-transparent text-[#1A1A1A]/60 border-[#1A1A1A]/10 hover:bg-[#1A1A1A]/5 hover:text-[#1A1A1A]"
                      }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              </div>

              {/* Grid content list container */}
              {filteredPostsList.length > 0 ? (
                <div 
                  id="posts-grid-holder"
                  className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8"
                >
                  {filteredPostsList.map((post) => (
                    <PostCard
                      key={post.id}
                      post={post}
                      currentUser={currentUser}
                      onSelect={(postId) => setSelectedPostId(postId)}
                      onEdit={(e) => {
                        e.stopPropagation();
                        handleOpenEdit(post);
                      }}
                      onDelete={(e) => {
                        e.stopPropagation();
                        handleDeletePost(post.id);
                      }}
                      onLike={handleLikePost}
                    />
                  ))}
                </div>
              ) : (
                /* No Results Fallback Layout */
                <div id="empty-posts-fallback" className="rounded-none border border-dashed border-[#1A1A1A]/20 bg-[#F5F2EF] py-16 px-8 text-center max-w-xl mx-auto mt-6">
                  <div className="h-10 w-10 rounded-none bg-[#1A1A1A]/5 flex items-center justify-center mx-auto mb-4 text-[#1A1A1A]/50">
                    <Filter className="h-4 w-4" />
                  </div>
                  <h3 className="text-sm font-bold uppercase tracking-widest text-[#1A1A1A]">
                    No articles align with filter
                  </h3>
                  <p className="text-xs text-[#1A1A1A]/60 mt-2 max-w-xs mx-auto leading-relaxed font-serif">
                    Try searching for broader keywords, switching categories, or contribute by publishing the first story yourself!
                  </p>
                  
                  <div className="flex gap-3 justify-center mt-6">
                    {searchQuery || selectedCategory !== "All" ? (
                      <button
                        onClick={() => {
                          setSearchQuery("");
                          setSelectedCategory("All");
                        }}
                        id="empty-clear-filters-btn"
                        className="rounded-none bg-transparent text-[#1A1A1A] border border-[#1A1A1A]/20 px-4 py-2 text-[10px] font-bold uppercase tracking-widest hover:bg-[#1A1A1A]/5 transition cursor-pointer"
                      >
                        Reset Filter
                      </button>
                    ) : null}

                    {currentUser ? (
                      <button
                        onClick={handleOpenCompose}
                        id="empty-write-btn"
                        className="rounded-none bg-[#1A1A1A] text-[#FDFCFB] px-4 py-2 text-[10px] font-bold uppercase tracking-widest hover:bg-transparent hover:text-[#1A1A1A] border border-[#1A1A1A] transition cursor-pointer shadow-xs"
                      >
                        Publish Something
                      </button>
                    ) : (
                      <button
                        onClick={() => handleOpenAuth("register")}
                        id="empty-register-btn"
                        className="rounded-none bg-[#1A1A1A] text-[#FDFCFB] px-4 py-2 text-[10px] font-bold uppercase tracking-widest hover:bg-transparent hover:text-[#1A1A1A] border border-[#1A1A1A] transition cursor-pointer shadow-xs"
                      >
                        Become a Writer
                      </button>
                    )}
                  </div>
                </div>
              )}
            </motion.div>
          )}

        </AnimatePresence>
      </main>

      {/* Modals & Dialog components */}
      <AnimatePresence>
        {/* Registration & Login overlay */}
        {authModalOpen && (
          <AuthModal
            isOpen={authModalOpen}
            onClose={() => setAuthModalOpen(false)}
            onAuthSuccess={handleAuthSuccess}
            initialMode={authModalInitialMode}
          />
        )}

        {/* Compose/Edit Workspace Overlay */}
        {postEditorOpen && currentUser && (
          <PostEditor
            isOpen={postEditorOpen}
            onClose={() => setPostEditorOpen(false)}
            onSave={handleSavePost}
            currentUser={currentUser}
            editingPost={editingPost}
          />
        )}
      </AnimatePresence>

      {/* Humble Footer info */}
      <footer className="mt-auto border-t border-[#1A1A1A]/10 bg-[#F5F2EF] py-8 text-[11px] text-[#1A1A1A]/50 font-sans">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="uppercase tracking-wider">
            Blogging Platform. Crafted with React, Tailwind, and local cache.
          </p>
          <div className="flex items-center gap-4">
            <button
              onClick={handleResetData}
              id="reset-factory-data-btn"
              className="inline-flex items-center gap-1.5 hover:text-[#1A1A1A] border-none bg-transparent cursor-pointer font-bold uppercase tracking-wider text-[10px]"
              title="Restores the sample post content and preloaded comments"
            >
              <RefreshCw className="h-3 w-3" />
              Reset Platform Data
            </button>
            <span className="text-[#1A1A1A]/20">|</span>
            <span className="font-mono text-[9px]">v1.0.0</span>
          </div>
        </div>
      </footer>

    </div>
  );
}
