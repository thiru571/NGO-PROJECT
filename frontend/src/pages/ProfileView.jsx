import React, { useState, useEffect } from "react";
import { FaUser, FaEnvelope, FaPhone, FaBuilding, FaBriefcase, FaEdit, FaSave, FaCamera, FaIdCard, FaCheckCircle, FaShieldAlt } from "react-icons/fa";
import { MdVerified } from "react-icons/md";
import { BsFillShieldLockFill } from "react-icons/bs";

const ProfileView = () => {
  const [profile, setProfile] = useState({});
  const [editing, setEditing] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    const storedProfile = JSON.parse(localStorage.getItem("profile"));
    if (storedProfile) {
      setProfile(storedProfile);
    } else {
      // Set default profile if none exists
      setProfile({
        name: "John Doe",
        email: "john.doe@example.com",
        phone: "+91 9876543210",
        organization: "Helping Hands NGO",
        role: "Project Manager",
        joinDate: "January 2024",
        location: "Chennai, India"
      });
    }
  }, []);

  const handleChange = (e) => {
    setProfile({
      ...profile,
      [e.target.name]: e.target.value
    });
  };

  const handleSave = () => {
    localStorage.setItem("profile", JSON.stringify(profile));
    setEditing(false);
    
    // Show success message with animation
    const alertDiv = document.createElement('div');
    alertDiv.className = 'fixed top-24 right-4 bg-green-500 text-white px-6 py-3 rounded-lg shadow-lg animate-slideIn z-50';
    alertDiv.innerHTML = '✅ Profile Updated Successfully';
    document.body.appendChild(alertDiv);
    setTimeout(() => {
      alertDiv.remove();
    }, 3000);
  };

  const handleCancel = () => {
    const storedProfile = JSON.parse(localStorage.getItem("profile"));
    if (storedProfile) {
      setProfile(storedProfile);
    }
    setEditing(false);
  };

  if (!profile) {
    return (
      <div className="pt-28 min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center">
        <div className="text-center bg-white p-12 rounded-2xl shadow-xl">
          <FaUser className="text-6xl text-gray-400 mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-gray-800 mb-2">No Profile Found</h2>
          <p className="text-gray-500 mb-6">Create your profile to get started</p>
          <button
            onClick={() => setEditing(true)}
            className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-6 py-3 rounded-xl font-semibold hover:from-blue-700 hover:to-indigo-700 transition-all duration-300 shadow-lg"
          >
            Create Profile
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="pt-28 min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 flex items-start justify-center px-4 pb-12">
      
      {/* Decorative background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-blue-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-purple-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-2000"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-indigo-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-4000"></div>
      </div>

      <div className="relative z-10 w-full max-w-4xl">
        {/* Profile Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-2 bg-white/80 backdrop-blur-sm text-blue-600 px-4 py-2 rounded-full mb-4 shadow-lg">
            <FaIdCard className="text-blue-600" />
            <span className="text-sm font-medium">Personal Information</span>
          </div>
          
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 bg-clip-text text-transparent">
              My Profile
            </span>
          </h1>
          
          <div className="w-24 h-1 bg-gradient-to-r from-blue-400 to-purple-400 mx-auto rounded-full mb-6"></div>
        </div>

        {/* Main Profile Card */}
        <div className="bg-white/90 backdrop-blur-sm rounded-3xl shadow-2xl overflow-hidden transform hover:shadow-3xl transition-all duration-500">
          
          {/* Profile Cover Image */}
          <div className="h-32 bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 relative">
            <div className="absolute -bottom-16 left-8">
              <div 
                className="relative group"
                onMouseEnter={() => setIsHovered(true)}
                onMouseLeave={() => setIsHovered(false)}
              >
                <div className="w-32 h-32 bg-white rounded-2xl shadow-xl flex items-center justify-center border-4 border-white transform hover:scale-105 transition-all duration-300">
                  <span className="text-5xl font-bold text-blue-600">
                    {profile.name ? profile.name.charAt(0).toUpperCase() : 'U'}
                  </span>
                </div>
                {editing && (
                  <button className="absolute -bottom-2 -right-2 w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center text-white hover:bg-blue-700 transition-all duration-300 shadow-lg">
                    <FaCamera className="text-sm" />
                  </button>
                )}
                {isHovered && !editing && (
                  <div className="absolute inset-0 bg-black/50 rounded-2xl flex items-center justify-center text-white text-sm font-medium">
                    View Photo
                  </div>
                )}
              </div>
            </div>
            
            {/* Edit/View Mode Indicator */}
            <div className="absolute top-4 right-4">
              <span className={`px-4 py-2 rounded-full text-sm font-semibold shadow-lg ${
                editing 
                  ? 'bg-yellow-100 text-yellow-700 border border-yellow-200' 
                  : 'bg-green-100 text-green-700 border border-green-200'
              }`}>
                {editing ? '✎ Edit Mode' : '👁 View Mode'}
              </span>
            </div>
          </div>

          {/* Profile Content */}
          <div className="pt-20 p-8">
            {/* Profile Info Grid */}
            <div className="grid md:grid-cols-2 gap-6">
              {/* Full Name */}
              <div className="group">
                <label className="block text-sm font-medium text-gray-600 mb-2">
                  <FaUser className="inline mr-2 text-blue-600" />
                  Full Name
                </label>
                <div className="relative">
                  <input
                    type="text"
                    name="name"
                    value={profile.name || ""}
                    onChange={handleChange}
                    disabled={!editing}
                    className={`w-full p-4 rounded-xl transition-all duration-300 ${
                      editing 
                        ? 'bg-white border-2 border-blue-200 focus:border-blue-600 focus:ring-2 focus:ring-blue-200 pl-4' 
                        : 'bg-gray-50 border-2 border-transparent cursor-default font-semibold text-gray-800'
                    }`}
                    placeholder="Enter your full name"
                  />
                  {!editing && (
                    <div className="absolute right-3 top-1/2 transform -translate-y-1/2">
                      <FaCheckCircle className="text-green-500" />
                    </div>
                  )}
                </div>
              </div>

              {/* Email */}
              <div className="group">
                <label className="block text-sm font-medium text-gray-600 mb-2">
                  <FaEnvelope className="inline mr-2 text-blue-600" />
                  Email Address
                </label>
                <div className="relative">
                  <input
                    type="email"
                    name="email"
                    value={profile.email || ""}
                    onChange={handleChange}
                    disabled={!editing}
                    className={`w-full p-4 rounded-xl transition-all duration-300 ${
                      editing 
                        ? 'bg-white border-2 border-blue-200 focus:border-blue-600 focus:ring-2 focus:ring-blue-200 pl-4' 
                        : 'bg-gray-50 border-2 border-transparent cursor-default font-semibold text-gray-800'
                    }`}
                    placeholder="Enter your email"
                  />
                  {!editing && (
                    <div className="absolute right-3 top-1/2 transform -translate-y-1/2">
                      <MdVerified className="text-blue-500 text-xl" />
                    </div>
                  )}
                </div>
              </div>

              {/* Phone */}
              <div className="group">
                <label className="block text-sm font-medium text-gray-600 mb-2">
                  <FaPhone className="inline mr-2 text-blue-600" />
                  Phone Number
                </label>
                <input
                  type="text"
                  name="phone"
                  value={profile.phone || ""}
                  onChange={handleChange}
                  disabled={!editing}
                  className={`w-full p-4 rounded-xl transition-all duration-300 ${
                    editing 
                      ? 'bg-white border-2 border-blue-200 focus:border-blue-600 focus:ring-2 focus:ring-blue-200' 
                      : 'bg-gray-50 border-2 border-transparent cursor-default font-semibold text-gray-800'
                  }`}
                  placeholder="Enter your phone number"
                />
              </div>

              {/* Organization */}
              <div className="group">
                <label className="block text-sm font-medium text-gray-600 mb-2">
                  <FaBuilding className="inline mr-2 text-blue-600" />
                  Organization
                </label>
                <input
                  type="text"
                  name="organization"
                  value={profile.organization || ""}
                  onChange={handleChange}
                  disabled={!editing}
                  className={`w-full p-4 rounded-xl transition-all duration-300 ${
                    editing 
                      ? 'bg-white border-2 border-blue-200 focus:border-blue-600 focus:ring-2 focus:ring-blue-200' 
                      : 'bg-gray-50 border-2 border-transparent cursor-default font-semibold text-gray-800'
                  }`}
                  placeholder="Enter your organization"
                />
              </div>

              {/* Role */}
              <div className="group">
                <label className="block text-sm font-medium text-gray-600 mb-2">
                  <FaBriefcase className="inline mr-2 text-blue-600" />
                  Role
                </label>
                <input
                  type="text"
                  name="role"
                  value={profile.role || ""}
                  onChange={handleChange}
                  disabled={!editing}
                  className={`w-full p-4 rounded-xl transition-all duration-300 ${
                    editing 
                      ? 'bg-white border-2 border-blue-200 focus:border-blue-600 focus:ring-2 focus:ring-blue-200' 
                      : 'bg-gray-50 border-2 border-transparent cursor-default font-semibold text-gray-800'
                  }`}
                  placeholder="Enter your role"
                />
              </div>

              {/* Join Date (Static) */}
              <div className="group">
                <label className="block text-sm font-medium text-gray-600 mb-2">
                  <FaShieldAlt className="inline mr-2 text-blue-600" />
                  Member Since
                </label>
                <div className="w-full p-4 bg-gray-50 rounded-xl font-semibold text-gray-800 border-2 border-transparent">
                  {profile.joinDate || "January 2024"}
                </div>
              </div>
            </div>

            {/* Additional Info Section */}
            <div className="mt-8 p-6 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl">
              <div className="flex items-center gap-4">
                <BsFillShieldLockFill className="text-2xl text-blue-600" />
                <div>
                  <h3 className="font-semibold text-gray-800">Privacy Protected</h3>
                  <p className="text-sm text-gray-600">Your information is securely stored and never shared</p>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex justify-center gap-4 mt-8">
              {!editing ? (
                <>
                  <button
                    onClick={() => setEditing(true)}
                    className="group relative px-8 py-4 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-xl font-semibold hover:from-blue-700 hover:to-indigo-700 transition-all duration-300 shadow-lg shadow-blue-600/25 hover:shadow-blue-600/40 transform hover:scale-105 overflow-hidden"
                  >
                    <span className="relative z-10 flex items-center gap-2">
                      <FaEdit className="group-hover:rotate-12 transition-transform duration-300" />
                      Edit Profile
                    </span>
                    <div className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/20 to-white/0 transform -translate-x-full group-hover:translate-x-full transition-transform duration-700"></div>
                  </button>

                  <button className="px-8 py-4 bg-gray-100 text-gray-700 rounded-xl font-semibold hover:bg-gray-200 transition-all duration-300">
                    View Activity
                  </button>
                </>
              ) : (
                <>
                  <button
                    onClick={handleSave}
                    className="group relative px-8 py-4 bg-gradient-to-r from-green-600 to-emerald-600 text-white rounded-xl font-semibold hover:from-green-700 hover:to-emerald-700 transition-all duration-300 shadow-lg shadow-green-600/25 hover:shadow-green-600/40 transform hover:scale-105 overflow-hidden"
                  >
                    <span className="relative z-10 flex items-center gap-2">
                      <FaSave className="group-hover:scale-110 transition-transform duration-300" />
                      Save Changes
                    </span>
                    <div className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/20 to-white/0 transform -translate-x-full group-hover:translate-x-full transition-transform duration-700"></div>
                  </button>

                  <button
                    onClick={handleCancel}
                    className="px-8 py-4 bg-gray-100 text-gray-700 rounded-xl font-semibold hover:bg-gray-200 transition-all duration-300"
                  >
                    Cancel
                  </button>
                </>
              )}
            </div>

            {/* Profile Stats */}
            <div className="grid grid-cols-3 gap-4 mt-8 pt-8 border-t border-gray-200">
              <div className="text-center">
                <p className="text-2xl font-bold text-blue-600">12</p>
                <p className="text-sm text-gray-600">Projects</p>
              </div>
              <div className="text-center">
                <p className="text-2xl font-bold text-green-600">45</p>
                <p className="text-sm text-gray-600">Donations</p>
              </div>
              <div className="text-center">
                <p className="text-2xl font-bold text-purple-600">89</p>
                <p className="text-sm text-gray-600">Impact Score</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Add custom CSS for animations */}
      <style jsx>{`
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
        @keyframes slideIn {
          from {
            transform: translateX(100%);
            opacity: 0;
          }
          to {
            transform: translateX(0);
            opacity: 1;
          }
        }
        .animate-slideIn {
          animation: slideIn 0.3s ease-out forwards;
        }
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .grid > div {
          animation: fadeInUp 0.5s ease-out forwards;
        }
      `}</style>
    </div>
  );
};

export default ProfileView;