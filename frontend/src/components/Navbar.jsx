import React, { useEffect, useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";

const Navbar = () => {
  const navigate = useNavigate();
  const location = useLocation();
  
  const [darkMode, setDarkMode] = useState(() => {
    return localStorage.getItem("theme") === "dark";
  });

  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
  const root = document.documentElement;

  if (darkMode) {
    root.classList.add("dark");
  } else {
    root.classList.remove("dark");
  }

  localStorage.setItem("theme", darkMode ? "dark" : "light");
}, [darkMode]);

  // Add scroll effect
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav className={`w-full px-6 py-3 fixed top-0 z-50 transition-all duration-300 ${
      isScrolled 
        ? "bg-slate-900/95 backdrop-blur-md shadow-lg shadow-black/10" 
        : "bg-slate-900"
    } text-white`}>
      <div className="max-w-7xl mx-auto flex items-center justify-between">

        {/* Left Section */}
        <div className="flex items-center gap-4">
          {/* Hamburger with animation */}
          <button className="text-2xl md:hidden hover:bg-white/10 p-2 rounded-lg transition-all duration-200 group">
            <div className="space-y-1.5">
              <span className="block w-6 h-0.5 bg-white group-hover:bg-green-400 transition-colors"></span>
              <span className="block w-5 h-0.5 bg-white group-hover:bg-green-400 transition-colors"></span>
              <span className="block w-4 h-0.5 bg-white group-hover:bg-green-400 transition-colors"></span>
            </div>
          </button>

          {/* Logo with enhanced styling */}
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-gradient-to-br from-green-400 to-emerald-600 rounded-lg flex items-center justify-center shadow-lg shadow-green-500/20">
              <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 20 20">
                <path d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.5-7.5a.5.5 0 01-.5.5h-6a.5.5 0 010-1h6a.5.5 0 01.5.5z"/>
              </svg>
            </div>
            <h1 className="text-xl font-bold bg-gradient-to-r from-green-400 to-emerald-400 bg-clip-text text-transparent">
              NGO Impact Assessment system
            </h1>
          </div>
        </div>

        {/* Navigation Links with enhanced hover effects */}
        <ul className="hidden md:flex gap-1 text-sm font-medium">
          {[
            { path: "/home", label: "Home", icon: "🏠" },
            { path: "/about", label: "About", icon: "ℹ️" },
            { path: "/projects", label: "Projects", icon: "📊" },
            { path: "/impact-analysis", label: "Impact", icon: "📈" },
            { path: "/contact", label: "Contact", icon: "📞" }
          ].map((item) => (
            <li key={item.path}>
              <Link
                to={item.path}
                className={`relative px-4 py-2 rounded-lg flex items-center gap-2 transition-all duration-200 group ${
                  location.pathname === item.path
                    ? "text-green-400 bg-white/10"
                    : "text-gray-300 hover:text-white hover:bg-white/5"
                }`}
              >
                <span className="text-lg opacity-75 group-hover:opacity-100 transition-opacity">
                  {item.icon}
                </span>
                <span>{item.label}</span>
                {location.pathname === item.path && (
                  <span className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-1/2 h-0.5 bg-green-400 rounded-full"></span>
                )}
              </Link>
            </li>
          ))}
        </ul>

        {/* Profile Section with enhanced styling */}
        <div className="flex items-center gap-2">
          {/* Dark Mode Toggle with animation */}
          <button
            onClick={() => setDarkMode(!darkMode)}
            className="relative w-10 h-10 rounded-xl bg-white/5 hover:bg-white/10 flex items-center justify-center text-xl transition-all duration-300 group"
            title="Toggle Dark Mode"
          >
            <span className="transform group-hover:scale-110 transition-transform duration-300">
              {darkMode ? "☀️" : "🌙"}
            </span>
            <span className="absolute inset-0 rounded-xl bg-gradient-to-r from-yellow-400/0 to-yellow-400/0 group-hover:from-yellow-400/10 group-hover:to-yellow-400/0 transition-all duration-300"></span>
          </button>

          {/* Profile Icon with enhanced styling */}
          <button
            onClick={() => navigate("/profile")}
            className="relative w-10 h-10 rounded-xl bg-gradient-to-br from-green-500 to-emerald-600 flex items-center justify-center text-xl hover:from-green-600 hover:to-emerald-700 transition-all duration-300 shadow-lg shadow-green-500/20 group"
          >
            <span className="transform group-hover:scale-110 transition-transform duration-300">
              👤
            </span>
          </button>

          {/* Settings Button with enhanced styling */}
          <button
            onClick={() => navigate("/settings")}
            className="hidden sm:flex items-center gap-2 bg-white/5 hover:bg-white/10 px-4 py-2 rounded-xl text-sm transition-all duration-300 group"
          >
            <svg className="w-4 h-4 group-hover:rotate-90 transition-transform duration-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
            <span>Settings</span>
          </button>

          {/* Logout Button with enhanced styling */}
          <button
            onClick={() => {
              localStorage.removeItem("isLoggedIn");
              navigate("/");
            }}
            className="flex items-center gap-2 bg-gradient-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700 px-4 py-2 rounded-xl text-sm transition-all duration-300 shadow-lg shadow-red-500/20 hover:shadow-red-500/30 group"
          >
            <svg className="w-4 h-4 group-hover:translate-x-0.5 transition-transform duration-200" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
            </svg>
            <span className="hidden sm:inline">Logout</span>
          </button>
        </div>

      </div>

      {/* Mobile Menu Preview - You can expand this later */}
      <div className="md:hidden absolute top-full left-0 right-0 bg-slate-900/95 backdrop-blur-md border-t border-white/10 hidden">
        {/* Mobile menu items will go here */}
      </div>

      {/* Add custom CSS for animations */}
      <style jsx>{`
        @keyframes slideIn {
          from {
            opacity: 0;
            transform: translateY(-10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        nav > div > ul > li {
          animation: slideIn 0.3s ease-out forwards;
        }
      `}</style>
    </nav>
  );
};

export default Navbar;