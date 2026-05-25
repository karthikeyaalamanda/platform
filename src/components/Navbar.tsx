import { User, Category, CATEGORIES } from "../types";
import { Search, LogIn, LogOut, FilePlus, BookOpen, Sparkles, User as UserIcon } from "lucide-react";

interface NavbarProps {
  currentUser: User | null;
  searchQuery: string;
  onSearchChange: (query: string) => void;
  selectedCategory: "All" | Category;
  onCategoryChange: (cat: "All" | Category) => void;
  onOpenAuth: () => void;
  onOpenCompose: () => void;
  onLogout: () => void;
}

export default function Navbar({
  currentUser,
  searchQuery,
  onSearchChange,
  selectedCategory,
  onCategoryChange,
  onOpenAuth,
  onOpenCompose,
  onLogout,
}: NavbarProps) {
  return (
    <header className="sticky top-0 z-40 w-full border-b border-[#1A1A1A]/10 bg-[#FDFCFB]/90 backdrop-blur-md">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between gap-4">
          
          {/* Logo Brand Title */}
          <div 
            onClick={() => onCategoryChange("All")}
            className="flex items-center gap-2 cursor-pointer select-none group"
            id="brand-logo-container"
          >
            <div className="flex h-9 w-9 items-center justify-center rounded-none bg-[#1A1A1A] text-[#FDFCFB] font-bold text-lg shadow-xs transition-colors group-hover:bg-[#1A1A1A]/80">
              <span className="font-serif italic font-extrabold">V</span>
            </div>
            <span className="text-xl font-black font-sans uppercase tracking-tighter text-[#1A1A1A] italic hidden sm:block">
              Verbum<span className="text-emerald-700">.</span>
            </span>
          </div>

          {/* Search bar inside header */}
          <div className="flex-1 max-w-md relative">
            <Search className="absolute left-3 top-3 h-4 w-4 text-[#1A1A1A]/40" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Search headings, themes, or articles..."
              id="global-search-input"
              className="w-full rounded-none border border-[#1A1A1A]/20 bg-transparent py-1.5 pl-10 pr-4 text-xs outline-hidden focus:border-[#1A1A1A]/80 transition font-sans placeholder:text-[#1A1A1A]/30"
            />
          </div>

          {/* Left / Right actions */}
          <div className="flex items-center gap-3">
            {/* Category selection */}
            <div className="hidden md:block">
              <select
                value={selectedCategory}
                onChange={(e) => onCategoryChange(e.target.value as any)}
                id="global-category-filter"
                className="rounded-none border border-[#1A1A1A]/20 px-3 py-1.5 text-xs bg-transparent outline-hidden font-sans uppercase tracking-wider font-semibold text-[#1A1A1A]/80 focus:border-[#1A1A1A] cursor-pointer"
              >
                <option value="All">All Categories</option>
                {CATEGORIES.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>

            {currentUser ? (
              <div className="flex items-center gap-3">
                {/* Compose article btn */}
                <button
                  onClick={onOpenCompose}
                  id="navbar-compose-btn"
                  className="inline-flex items-center gap-1.5 rounded-none bg-[#1A1A1A] border border-[#1A1A1A] px-3.5 py-2 text-xs font-sans font-bold uppercase tracking-widest text-[#FDFCFB] hover:bg-transparent hover:text-[#1A1A1A] transition duration-200 cursor-pointer shadow-xs"
                >
                  <FilePlus className="h-3.5 w-3.5" />
                  <span className="hidden sm:inline">Write Post</span>
                </button>

                {/* Profile Avatar with dropdown fallback */}
                <div id="navbar-profile-box" className="flex items-center gap-2 pl-3 border-l border-[#1A1A1A]/10">
                  <img
                    src={currentUser.avatar}
                    alt={currentUser.name}
                    referrerPolicy="no-referrer"
                    title={`Logged in as @${currentUser.username}`}
                    className="h-8 w-8 rounded-full object-cover ring-1 ring-[#1A1A1A]/20"
                  />
                  <div className="hidden lg:block text-left">
                    <p className="text-xs font-bold font-sans text-[#1A1A1A] leading-tight">
                      {currentUser.name}
                    </p>
                    <p className="text-[10px] text-[#1A1A1A]/40 font-mono">
                      @{currentUser.username}
                    </p>
                  </div>

                  {/* Logout Icon */}
                  <button
                    onClick={onLogout}
                    title="Log Out"
                    id="navbar-logout-btn"
                    className="p-1.5 rounded-none text-[#1A1A1A]/40 hover:text-red-600 hover:bg-red-50 transition cursor-pointer ml-1"
                  >
                    <LogOut className="h-4 w-4" />
                  </button>
                </div>
              </div>
            ) : (
              <button
                onClick={onOpenAuth}
                id="navbar-login-btn"
                className="inline-flex items-center gap-1.5 rounded-none bg-[#1A1A1A] border border-[#1A1A1A] px-4 py-2 text-xs font-sans font-bold uppercase tracking-widest text-[#FDFCFB] hover:bg-transparent hover:text-[#1A1A1A] transition duration-200 cursor-pointer shadow-xs"
              >
                <LogIn className="h-3.5 w-3.5" />
                Sign In
              </button>
            )}
          </div>

        </div>
      </div>
    </header>
  );
}
