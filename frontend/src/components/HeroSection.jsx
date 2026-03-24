import React, { useEffect, useRef } from "react";
import { FaHandsHelping, FaChartLine, FaUsers, FaArrowRight, FaPlay, FaHeart } from "react-icons/fa";
import { MdVolunteerActivism, MdAnalytics } from "react-icons/md";

const HeroSection = () => {
  const scrollToFeatures = () => {
    const section = document.getElementById("features");
    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
    }
  };

  const parallaxRef = useRef(null);
  const statsRef = useRef(null);

  useEffect(() => {
    // Parallax effect
    const handleScroll = () => {
      if (parallaxRef.current) {
        const scrolled = window.scrollY;
        parallaxRef.current.style.transform = `translateY(${scrolled * 0.5}px)`;
      }
    };
    
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <section
      className="w-full min-h-screen bg-cover bg-center relative flex items-center overflow-hidden"
      style={{
        backgroundImage:
          "url('https://images.unsplash.com/photo-1542816417-0983c9c9ad53?q=80&w=2070&auto=format&fit=crop')",
      }}
    >
      {/* Enhanced background overlay with gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-slate-900/90 via-slate-800/80 to-emerald-900/70"></div>
      
      {/* Animated gradient orbs */}
      <div className="absolute top-20 left-10 w-64 h-64 bg-emerald-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob"></div>
      <div className="absolute bottom-20 right-10 w-64 h-64 bg-blue-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000"></div>
      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-4000"></div>

      <div ref={parallaxRef} className="relative max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center text-white">
        
        {/* Left Content */}
        <div className="space-y-8 animate-fadeIn">
          {/* Enhanced Badge with animation */}
          <div className="inline-flex items-center space-x-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full border border-white/20 hover:bg-white/20 transition-all duration-300 group cursor-default">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400"></span>
            </span>
            <span className="text-sm text-emerald-300 font-medium group-hover:text-emerald-200 transition-colors flex items-center gap-2">
              <FaHeart className="text-xs" />
              Join the movement • 5000+ members
            </span>
          </div>

          {/* Enhanced Heading */}
          <h1 className="text-5xl md:text-6xl font-bold leading-tight">
            Empowering <br />
            <span className="text-emerald-400 inline-block relative">
              Communities,
              <span className="absolute bottom-0 left-0 w-full h-0.5 bg-gradient-to-r from-emerald-400 to-transparent scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left"></span>
            </span> <br />
            Creating Lasting Impact!
          </h1>

          {/* Enhanced Description */}
          <p className="text-lg text-gray-200 max-w-lg backdrop-blur-sm bg-white/5 p-4 rounded-xl border border-white/10 inline-block">
            <span className="flex items-center gap-2">
              <span className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse"></span>
              Manage Projects • Track Donations • Analyze Impact
            </span>
          </p>

          {/* Enhanced Stats */}
          <div ref={statsRef} className="grid grid-cols-3 gap-4 max-w-md">
            <div className="group bg-white/10 backdrop-blur-sm p-4 rounded-xl text-center border border-white/10 hover:bg-white/20 hover:scale-105 transition-all duration-300 cursor-default">
              <p className="text-2xl font-bold text-emerald-400 group-hover:text-emerald-300 transition-colors">500+</p>
              <p className="text-sm text-gray-300 group-hover:text-white transition-colors flex items-center justify-center gap-1">
                <FaHandsHelping className="text-xs" /> Projects
              </p>
              <div className="w-full h-0.5 bg-emerald-500/30 rounded-full mt-2 overflow-hidden">
                <div className="w-3/4 h-full bg-emerald-400 rounded-full animate-pulse"></div>
              </div>
            </div>

            <div className="group bg-white/10 backdrop-blur-sm p-4 rounded-xl text-center border border-white/10 hover:bg-white/20 hover:scale-105 transition-all duration-300 cursor-default">
              <p className="text-2xl font-bold text-blue-400 group-hover:text-blue-300 transition-colors">10k+</p>
              <p className="text-sm text-gray-300 group-hover:text-white transition-colors flex items-center justify-center gap-1">
                <FaUsers className="text-xs" /> Lives
              </p>
              <div className="w-full h-0.5 bg-blue-500/30 rounded-full mt-2 overflow-hidden">
                <div className="w-4/5 h-full bg-blue-400 rounded-full animate-pulse"></div>
              </div>
            </div>

            <div className="group bg-white/10 backdrop-blur-sm p-4 rounded-xl text-center border border-white/10 hover:bg-white/20 hover:scale-105 transition-all duration-300 cursor-default">
              <p className="text-2xl font-bold text-purple-400 group-hover:text-purple-300 transition-colors">50+</p>
              <p className="text-sm text-gray-300 group-hover:text-white transition-colors flex items-center justify-center gap-1">
                <MdVolunteerActivism className="text-xs" /> Partners
              </p>
              <div className="w-full h-0.5 bg-purple-500/30 rounded-full mt-2 overflow-hidden">
                <div className="w-2/3 h-full bg-purple-400 rounded-full animate-pulse"></div>
              </div>
            </div>
          </div>

          {/* Enhanced Buttons */}
          <div className="flex gap-4 pt-4">
            <button
              onClick={scrollToFeatures}
              className="group relative px-8 py-3 bg-gradient-to-r from-emerald-500 to-emerald-600 rounded-full font-semibold hover:from-emerald-600 hover:to-emerald-700 transition-all duration-300 shadow-lg shadow-emerald-500/25 hover:shadow-emerald-500/40 transform hover:scale-105 overflow-hidden"
            >
              <span className="relative z-10 flex items-center gap-2">
                Get Started
                <FaArrowRight className="group-hover:translate-x-1 transition-transform duration-300" />
              </span>
              <div className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/20 to-white/0 transform -translate-x-full group-hover:translate-x-full transition-transform duration-700"></div>
            </button>

            <button className="group relative px-8 py-3 border-2 border-white/50 rounded-full font-semibold hover:bg-white hover:text-slate-900 transition-all duration-300 overflow-hidden backdrop-blur-sm">
              <span className="relative z-10 flex items-center gap-2">
                <FaPlay className="text-sm group-hover:scale-110 transition-transform" />
                Learn More
              </span>
              <div className="absolute inset-0 bg-white transform -translate-x-full group-hover:translate-x-0 transition-transform duration-300"></div>
            </button>
          </div>
        </div>

        {/* Right Image */}
        <div className="hidden md:flex justify-center animate-fadeIn">
          <div className="relative group">
            {/* Animated gradient border */}
            <div className="absolute -inset-1 bg-gradient-to-r from-emerald-500 via-blue-500 to-purple-500 rounded-xl blur opacity-75 group-hover:opacity-100 transition duration-1000 group-hover:duration-200"></div>
            
            {/* Image container */}
            <div className="relative rounded-xl overflow-hidden shadow-2xl transform group-hover:scale-105 transition-all duration-500">
              <img
                src="https://t4.ftcdn.net/jpg/08/09/80/35/360_F_809803559_IJL9iHOXkNXjN2I2XusYMXmBXsvRCMT9.jpg"
                alt="NGO Volunteers"
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              
              {/* Overlay text on hover */}
              <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black/70 to-transparent transform translate-y-full group-hover:translate-y-0 transition-transform duration-500">
                <p className="text-white text-sm font-semibold">Making a difference together</p>
              </div>
            </div>
            
            {/* Decorative elements */}
            <div className="absolute -top-4 -right-4 w-20 h-20 bg-emerald-500/20 rounded-full blur-xl animate-pulse"></div>
            <div className="absolute -bottom-4 -left-4 w-20 h-20 bg-purple-500/20 rounded-full blur-xl animate-pulse"></div>
          </div>
        </div>
      </div>

      {/* Enhanced Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 text-white/70 text-sm animate-bounce">
        <div className="flex flex-col items-center gap-2">
          <span className="text-xs uppercase tracking-wider font-medium">Scroll</span>
          <div className="w-5 h-8 border-2 border-white/30 rounded-full flex justify-center">
            <div className="w-1 h-2 bg-white/70 rounded-full animate-scroll"></div>
          </div>
        </div>
      </div>

      {/* Add custom CSS for animations */}
      <style jsx>{`
        @keyframes blob {
          0% {
            transform: translate(0px, 0px) scale(1);
          }
          33% {
            transform: translate(30px, -50px) scale(1.1);
          }
          66% {
            transform: translate(-20px, 20px) scale(0.9);
          }
          100% {
            transform: translate(0px, 0px) scale(1);
          }
        }
        
        .animate-blob {
          animation: blob 7s infinite;
        }
        
        .animation-delay-2000 {
          animation-delay: 2s;
        }
        
        .animation-delay-4000 {
          animation-delay: 4s;
        }
        
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        .animate-fadeIn {
          animation: fadeIn 1s ease-out forwards;
          opacity: 0;
        }
        
        @keyframes scroll {
          0% {
            transform: translateY(0);
            opacity: 1;
          }
          75% {
            transform: translateY(6px);
            opacity: 0;
          }
          100% {
            transform: translateY(0);
            opacity: 0;
          }
        }
        
        .animate-scroll {
          animation: scroll 2s ease-in-out infinite;
        }
        
        @keyframes pulse {
          0%, 100% {
            transform: scale(1);
            opacity: 0.2;
          }
          50% {
            transform: scale(1.1);
            opacity: 0.3;
          }
        }
        
        .animate-pulse {
          animation: pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite;
        }
      `}</style>
    </section>
  );
};

export default HeroSection;