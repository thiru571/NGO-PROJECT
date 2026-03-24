import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { FaUser, FaEnvelope, FaSave, FaArrowLeft, FaCheckCircle, FaUserPlus, FaShieldAlt } from "react-icons/fa";
import { MdVerified } from "react-icons/md";
import { BsFillPersonPlusFill } from "react-icons/bs";

const ProfileCreate = () => {
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [isHovered, setIsHovered] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSave = (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    const profile = {
      name,
      email,
      createdAt: new Date().toISOString(),
      id: Date.now()
    };

    localStorage.setItem("profile", JSON.stringify(profile));

    // Show success message
    setTimeout(() => {
      setIsSubmitting(false);
      navigate("/home");
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 flex items-center justify-center px-4 relative overflow-hidden">
      
      {/* Decorative background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-blue-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-purple-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-2000"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-indigo-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-4000"></div>
        
        {/* Grid pattern overlay */}
        <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg width="60" height="60" viewBox="0 0 60 60" xmlns="http://www.w3.org/2000/svg"%3E%3Cg fill="none" fill-rule="evenodd"%3E%3Cg fill="%239C92AC" fill-opacity="0.05"%3E%3Cpath d="M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z"/%3E%3C/g%3E%3C/g%3E%3C/svg%3E')] opacity-20"></div>
      </div>

      {/* Back button */}
      <button
        onClick={() => navigate(-1)}
        className="absolute top-24 left-8 flex items-center gap-2 text-gray-600 hover:text-blue-600 transition-colors duration-300 group"
      >
        <div className="w-10 h-10 bg-white/80 backdrop-blur-sm rounded-full flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300">
          <FaArrowLeft className="text-gray-600 group-hover:text-blue-600" />
        </div>
        <span className="text-sm font-medium">Back</span>
      </button>

      <div className="relative z-10 w-full max-w-md">
        {/* Header with animation */}
        <div className="text-center mb-8 animate-fadeIn">
          <div className="inline-flex items-center gap-2 bg-white/80 backdrop-blur-sm text-blue-600 px-4 py-2 rounded-full mb-4 shadow-lg transform hover:scale-105 transition-all duration-300">
            <BsFillPersonPlusFill className="text-blue-600 animate-pulse" />
            <span className="text-sm font-medium">New User Registration</span>
          </div>
          
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 bg-clip-text text-transparent animate-gradient">
              Create Profile
            </span>
          </h1>
          
          <div className="w-24 h-1 bg-gradient-to-r from-blue-400 to-purple-400 mx-auto rounded-full mb-6 animate-width"></div>
          
          <p className="text-gray-600 text-sm max-w-sm mx-auto">
            Join our community and start making a difference
          </p>
        </div>

        {/* Main Form Card */}
        <div className="bg-white/90 backdrop-blur-sm rounded-3xl shadow-2xl overflow-hidden transform hover:shadow-3xl transition-all duration-500 animate-slideUp">
          
          {/* Decorative top bar */}
          <div className="h-2 bg-gradient-to-r from-blue-500 via-indigo-500 to-purple-500"></div>
          
          {/* Avatar Preview */}
          <div className="flex justify-center -mt-8 mb-6">
            <div 
              className="relative group"
              onMouseEnter={() => setIsHovered(true)}
              onMouseLeave={() => setIsHovered(false)}
            >
              <div className="w-24 h-24 bg-gradient-to-br from-blue-500 to-purple-500 rounded-2xl shadow-xl flex items-center justify-center border-4 border-white transform group-hover:scale-110 transition-all duration-500 rotate-3 group-hover:rotate-6">
                <span className="text-4xl font-bold text-white">
                  {name ? name.charAt(0).toUpperCase() : '?'}
                </span>
              </div>
              {isHovered && (
                <div className="absolute -bottom-2 -right-2 w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center text-white animate-bounce">
                  <FaUser className="text-sm" />
                </div>
              )}
              <div className="absolute -top-2 -right-2 w-6 h-6 bg-green-500 rounded-full flex items-center justify-center text-white text-xs border-2 border-white">
                <FaCheckCircle />
              </div>
            </div>
          </div>

          <form onSubmit={handleSave} className="p-8 pt-4">
            {/* Welcome message */}
            <div className="text-center mb-6">
              <h2 className="text-xl font-semibold text-gray-800">
                {name ? `Welcome, ${name}!` : 'Tell us about yourself'}
              </h2>
              <p className="text-xs text-gray-500 mt-1">
                Fill in your details to get started
              </p>
            </div>

            {/* Name Input */}
            <div className="mb-5 group">
              <label className="block text-sm font-medium text-gray-700 mb-2 group-hover:text-blue-600 transition-colors duration-300">
                <FaUser className="inline mr-2 text-blue-600" />
                Full Name
              </label>
              <div className="relative">
                <input
                  type="text"
                  placeholder="Enter your full name"
                  className="w-full pl-4 pr-12 py-4 border-2 border-gray-200 rounded-xl focus:border-blue-500 focus:ring-4 focus:ring-blue-100 outline-none transition-all duration-300 bg-white/50 backdrop-blur-sm"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                />
                {name && (
                  <div className="absolute right-4 top-1/2 transform -translate-y-1/2 text-green-500 animate-scale">
                    <FaCheckCircle />
                  </div>
                )}
              </div>
              <p className="text-xs text-gray-400 mt-2 ml-1">
                Enter your full name as it appears on ID
              </p>
            </div>

            {/* Email Input */}
            <div className="mb-6 group">
              <label className="block text-sm font-medium text-gray-700 mb-2 group-hover:text-blue-600 transition-colors duration-300">
                <FaEnvelope className="inline mr-2 text-blue-600" />
                Email Address
              </label>
              <div className="relative">
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="w-full pl-4 pr-12 py-4 border-2 border-gray-200 rounded-xl focus:border-blue-500 focus:ring-4 focus:ring-blue-100 outline-none transition-all duration-300 bg-white/50 backdrop-blur-sm"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
                {email && (
                  <div className="absolute right-4 top-1/2 transform -translate-y-1/2">
                    <MdVerified className="text-blue-500 text-xl animate-scale" />
                  </div>
                )}
              </div>
              <p className="text-xs text-gray-400 mt-2 ml-1">
                We'll never share your email with anyone else
              </p>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isSubmitting}
              className="relative w-full bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 text-white py-4 rounded-xl font-semibold hover:from-blue-700 hover:via-indigo-700 hover:to-purple-700 transition-all duration-300 shadow-lg shadow-blue-600/25 hover:shadow-blue-600/40 transform hover:scale-[1.02] disabled:opacity-70 disabled:cursor-not-allowed overflow-hidden group"
            >
              <span className="relative z-10 flex items-center justify-center gap-2">
                {isSubmitting ? (
                  <>
                    <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    <span>Creating Profile...</span>
                  </>
                ) : (
                  <>
                    <FaSave className="group-hover:rotate-12 transition-transform duration-300" />
                    <span>Save Profile</span>
                  </>
                )}
              </span>
              <div className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/20 to-white/0 transform -translate-x-full group-hover:translate-x-full transition-transform duration-700"></div>
            </button>

            {/* Security Badge */}
            <div className="mt-6 flex items-center justify-center gap-2 text-xs text-gray-400">
              <FaShieldAlt className="text-green-500" />
              <span>Your information is protected by 256-bit encryption</span>
            </div>
          </form>

          {/* Footer Links */}
          <div className="px-8 pb-6 text-center">
            <p className="text-xs text-gray-400">
              By creating a profile, you agree to our{' '}
              <button className="text-blue-600 hover:text-blue-700 hover:underline font-medium">
                Terms of Service
              </button>{' '}
              and{' '}
              <button className="text-blue-600 hover:text-blue-700 hover:underline font-medium">
                Privacy Policy
              </button>
            </p>
          </div>
        </div>

        {/* Additional Info Cards */}
        <div className="grid grid-cols-3 gap-3 mt-6">
          <div className="bg-white/60 backdrop-blur-sm rounded-xl p-3 text-center transform hover:scale-105 transition-all duration-300">
            <div className="text-xl mb-1">🚀</div>
            <p className="text-xs font-medium text-gray-700">Quick Setup</p>
          </div>
          <div className="bg-white/60 backdrop-blur-sm rounded-xl p-3 text-center transform hover:scale-105 transition-all duration-300">
            <div className="text-xl mb-1">🔒</div>
            <p className="text-xs font-medium text-gray-700">Secure</p>
          </div>
          <div className="bg-white/60 backdrop-blur-sm rounded-xl p-3 text-center transform hover:scale-105 transition-all duration-300">
            <div className="text-xl mb-1">✨</div>
            <p className="text-xs font-medium text-gray-700">Free</p>
          </div>
        </div>
      </div>

      {/* Add custom CSS for animations */}
      <style jsx>{
        @keyframes blob {
          0% { transform: translate(0px, 0px) scale(1); }
          33% { transform: translate(30px, -50px) scale(1.1); }
          66% { transform: translate(-20px, 20px) scale(0.9); }
          100% { transform: translate(0px, 0px) scale(1); }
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
            transform: translateY(-20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-fadeIn {
          animation: fadeIn 0.6s ease-out forwards;
        }
        @keyframes slideUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-slideUp {
          animation: slideUp 0.5s ease-out forwards;
        }
        @keyframes scale {
          0% { transform: scale(0); }
          50% { transform: scale(1.2); }
          100% { transform: scale(1); }
        }
        .animate-scale {
          animation: scale 0.3s ease-out forwards;
        }
        @keyframes gradient {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
        .animate-gradient {
          background-size: 200% auto;
          animation: gradient 3s ease infinite;
        }
        @keyframes width {
          from { width: 0; }
          to { width: 6rem; }
        }
        .animate-width {
          animation: width 0.8s ease-out forwards;
        }
      }</style>
    </div>
  );
};

export default ProfileCreate;