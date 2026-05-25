import React, { useState } from "react";
import { User } from "../types";
import { USER_AVATARS, SAMPLE_USERS } from "../utils/initialData";
import { X, Mail, Lock, User as UserIcon, Check, LogIn, UserPlus } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAuthSuccess: (user: User) => void;
  initialMode?: "login" | "register";
}

export default function AuthModal({ isOpen, onClose, onAuthSuccess, initialMode = "login" }: AuthModalProps) {
  const [mode, setMode] = useState<"login" | "register">(initialMode);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [username, setUsername] = useState("");
  const [selectedAvatar, setSelectedAvatar] = useState(USER_AVATARS[0]);
  const [error, setError] = useState("");

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!email || !password) {
      setError("Please fill in all standard fields.");
      return;
    }

    const savedUsersStr = localStorage.getItem("blog_users");
    const users: User[] = savedUsersStr ? JSON.parse(savedUsersStr) : [];

    if (mode === "register") {
      if (!name || !username) {
        setError("Please provide a name and a username.");
        return;
      }
      
      const emailExists = users.some((u) => u.email.toLowerCase() === email.toLowerCase());
      if (emailExists) {
        setError("This email address is already registered.");
        return;
      }

      const usernameExists = users.some((u) => u.username.toLowerCase() === username.toLowerCase());
      if (usernameExists) {
        setError("This username is already taken.");
        return;
      }

      // Create new user
      const newUser: User = {
        id: `user-${Date.now()}`,
        name,
        username: username.trim().toLowerCase(),
        email: email.trim(),
        avatar: selectedAvatar,
        createdAt: new Date().toISOString()
      };

      // In real life password would be hashed. For simulated frontend auth, we store password next to username
      const credentials = JSON.parse(localStorage.getItem("blog_credentials") || "{}");
      credentials[newUser.id] = password;
      localStorage.setItem("blog_credentials", JSON.stringify(credentials));

      users.push(newUser);
      localStorage.setItem("blog_users", JSON.stringify(users));
      
      localStorage.setItem("blog_current_user", JSON.stringify(newUser));
      onAuthSuccess(newUser);
      onClose();
    } else {
      // Login mode
      // First check default sample users (which are pre-validated)
      const isDefaultUser = email.toLowerCase() === "elena@blogify.com" || 
                            email.toLowerCase() === "marcus@blogify.com" || 
                            email.toLowerCase() === "clara@blogify.com";

      if (isDefaultUser && password === "password") {
        // Match default user
        const sampleMatch = email.toLowerCase() === "elena@blogify.com" ? "user-1" :
                           email.toLowerCase() === "marcus@blogify.com" ? "user-2" : "user-3";
        // Ensure default users are registered in blog_users
        const currentSavedUsersStr = localStorage.getItem("blog_users");
        let currentSavedUsers = currentSavedUsersStr ? JSON.parse(currentSavedUsersStr) : [];
        
        let matchUser = currentSavedUsers.find((u: User) => u.id === sampleMatch);
        if (!matchUser) {
          matchUser = SAMPLE_USERS.find((su: any) => su.id === sampleMatch);
          if (matchUser) {
            currentSavedUsers.push(matchUser);
            localStorage.setItem("blog_users", JSON.stringify(currentSavedUsers));
          }
        }
        
        if (matchUser) {
          localStorage.setItem("blog_current_user", JSON.stringify(matchUser));
          onAuthSuccess(matchUser);
          onClose();
          return;
        }
      }

      // Check registered users
      const match = users.find((u) => u.email.toLowerCase() === email.toLowerCase());
      if (!match) {
        setError("No registered account found with that email.");
        return;
      }

      const credentials = JSON.parse(localStorage.getItem("blog_credentials") || "{}");
      const savedPassword = credentials[match.id];
      if (savedPassword !== password) {
        setError("Invalid credentials. If using sample users, enter 'password'.");
        return;
      }

      localStorage.setItem("blog_current_user", JSON.stringify(match));
      onAuthSuccess(match);
      onClose();
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="absolute inset-0 bg-neutral-900/40 backdrop-blur-xs"
      />

      {/* Dialog container */}
      <motion.div
        initial={{ scale: 0.95, opacity: 0, y: 10 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.95, opacity: 0, y: 10 }}
        transition={{ type: "spring", duration: 0.4 }}
        id="auth-modal"
        className="relative w-full max-w-md overflow-hidden rounded-none border border-[#1A1A1A]/10 bg-[#FDFCFB] p-8 shadow-none z-10"
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          id="close-auth-modal"
          className="absolute top-4 right-4 rounded-none p-2 text-[#1A1A1A]/30 hover:bg-[#1A1A1A]/5 hover:text-[#1A1A1A] transition"
        >
          <X className="h-5 w-5" />
        </button>

        {/* Modal Header */}
        <div className="text-center mb-6 mt-2">
          <h2 className="text-3xl font-bold font-serif tracking-tight text-[#1A1A1A]">
            {mode === "login" ? "Welcome Back" : "Create Account"}
          </h2>
          <p className="text-xs text-[#1A1A1A]/60 font-sans uppercase tracking-wider mt-1.5">
            {mode === "login" 
              ? "Access your dashboard" 
              : "Register to write and comment"}
          </p>
        </div>

        {error && (
          <div id="auth-error" className="mb-4 rounded-none bg-red-50 p-3 text-xs font-bold text-red-600 border border-red-200">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          {mode === "register" && (
            <>
              {/* Full Name */}
              <div>
                <label className="block text-[10px] font-bold text-[#1A1A1A]/60 uppercase tracking-widest mb-1.5">
                  Full Name
                </label>
                <div className="relative">
                  <UserIcon className="absolute left-3 top-3 h-4 w-4 text-[#1A1A1A]/30" />
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="E.g. Elena Rostova"
                    id="register-name-input"
                    className="w-full rounded-none border border-[#1A1A1A]/20 bg-transparent py-2.5 pl-10 pr-4 text-sm outline-hidden focus:border-[#1A1A1A] transition text-[#1A1A1A]"
                  />
                </div>
              </div>

              {/* Username */}
              <div>
                <label className="block text-[10px] font-bold text-[#1A1A1A]/60 uppercase tracking-widest mb-1.5">
                  Username
                </label>
                <div className="relative">
                  <span className="absolute left-3 top-2.5 text-sm font-bold text-[#1A1A1A]/30 font-sans">@</span>
                  <input
                    type="text"
                    required
                    value={username}
                    onChange={(e) => setUsername(e.target.value.replace(/\s+/g, ""))}
                    placeholder="username"
                    id="register-username-input"
                    className="w-full rounded-none border border-[#1A1A1A]/20 bg-transparent py-2.5 pl-8 pr-4 text-sm outline-hidden focus:border-[#1A1A1A] transition text-[#1A1A1A]"
                  />
                </div>
              </div>

              {/* Avatar Selector */}
              <div>
                <label className="block text-[10px] font-bold text-[#1A1A1A]/60 uppercase tracking-widest mb-2">
                  Select Profile Avatar
                </label>
                <div className="flex flex-wrap gap-3 justify-center py-1">
                  {USER_AVATARS.map((avatarUrl, index) => (
                    <button
                      key={index}
                      type="button"
                      onClick={() => setSelectedAvatar(avatarUrl)}
                      className={`relative h-11 w-11 rounded-full overflow-hidden transition-all duration-200 ${
                        selectedAvatar === avatarUrl 
                          ? "ring-2 ring-[#1A1A1A] scale-105" 
                          : "ring-1 ring-[#1A1A1A]/10 opacity-70 hover:opacity-100"
                      }`}
                    >
                      <img src={avatarUrl} alt="avatar option" className="h-full w-full object-cover" referrerpolicy="no-referrer" />
                      {selectedAvatar === avatarUrl && (
                        <div className="absolute inset-0 bg-[#1A1A1A]/20 flex items-center justify-center">
                          <Check className="h-4 w-4 text-white font-bold" />
                        </div>
                      )}
                    </button>
                  ))}
                </div>
              </div>
            </>
          )}

          {/* Email Address */}
          <div>
            <label className="block text-[10px] font-bold text-[#1A1A1A]/60 uppercase tracking-widest mb-1.5">
              Email Address
            </label>
            <div className="relative">
              <Mail className="absolute left-3 top-3 h-4 w-4 text-[#1A1A1A]/30" />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="name@domain.com"
                id="auth-email-input"
                className="w-full rounded-none border border-[#1A1A1A]/20 bg-transparent py-2.5 pl-10 pr-4 text-sm outline-hidden focus:border-[#1A1A1A] transition text-[#1A1A1A]"
              />
            </div>
          </div>

          {/* Password */}
          <div>
            <div className="flex justify-between items-center mb-1.55">
              <label className="block text-[10px] font-bold text-[#1A1A1A]/60 uppercase tracking-widest">
                Password
              </label>
              {mode === "login" && (
                <span className="text-[9px] text-[#1A1A1A]/40 font-mono">
                  Default: password
                </span>
              )}
            </div>
            <div className="relative">
              <Lock className="absolute left-3 top-3 h-4 w-4 text-[#1A1A1A]/30" />
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                id="auth-password-input"
                className="w-full rounded-none border border-[#1A1A1A]/20 bg-transparent py-2.5 pl-10 pr-4 text-sm outline-hidden focus:border-[#1A1A1A] transition text-[#1A1A1A]"
              />
            </div>
          </div>

          {/* Action Button */}
          <button
            type="submit"
            id="auth-submit-btn"
            className="w-full rounded-none bg-[#1A1A1A] text-[#FDFCFB] border border-[#1A1A1A] py-3.5 text-xs font-sans font-bold uppercase tracking-widest hover:bg-transparent hover:text-[#1A1A1A] focus:outline-hidden transition flex items-center justify-center gap-2 mt-4 cursor-pointer"
          >
            {mode === "login" ? (
              <>
                <LogIn className="h-4 w-4" /> Sign In
              </>
            ) : (
              <>
                <UserPlus className="h-4 w-4" /> Create Account
              </>
            )}
          </button>
        </form>

        {/* Footer Toggle */}
        <div className="mt-6 pt-4 border-t border-[#1A1A1A]/10 text-center text-xs">
          <span className="text-[#1A1A1A]/50">
            {mode === "login" ? "Don't have an account?" : "Already have an account?"}
          </span>{" "}
          <button
            onClick={() => {
              setMode(mode === "login" ? "register" : "login");
              setError("");
            }}
            id="auth-toggle-mode-btn"
            className="font-bold text-[#1A1A1A] hover:underline cursor-pointer"
          >
            {mode === "login" ? "Register here" : "Sign in here"}
          </button>
        </div>
      </motion.div>
    </div>
  );
}
