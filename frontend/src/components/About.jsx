import React from "react";
import { FaHeart, FaHandsHelping, FaGraduationCap, FaTree, FaArrowRight, FaQuoteLeft, FaQuoteRight } from "react-icons/fa";
import { MdVerified, MdPeople, MdVolunteerActivism } from "react-icons/md";
import { BsFillLightningFill, BsGraphUp } from "react-icons/bs";
import { useNavigate } from "react-router-dom";

const About = () => {
  const navigate = useNavigate();

  return (
    <section className="py-24 bg-gradient-to-b from-white via-gray-50 to-white relative overflow-hidden">
      
      {/* Decorative background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-blue-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-purple-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-green-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-4000"></div>
        
        {/* Dot pattern overlay */}
        <div className="absolute inset-0 opacity-30" style={{ 
          backgroundImage: 'radial-gradient(circle at 1px 1px, #94a3b8 1px, transparent 0)',
          backgroundSize: '30px 30px'
        }}></div>
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Section Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 bg-gradient-to-r from-blue-100 to-purple-100 px-4 py-2 rounded-full mb-4 shadow-sm">
            <FaHeart className="text-red-500 animate-pulse" />
            <span className="text-sm font-medium text-blue-600">Our Mission & Vision</span>
          </div>
          
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            About{" "}
            <span className="bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
              Our NGO
            </span>
          </h2>
          
          <div className="w-24 h-1 bg-gradient-to-r from-blue-400 to-purple-400 mx-auto rounded-full mb-6"></div>
        </div>

        {/* Main Content Grid */}
        <div className="grid md:grid-cols-2 gap-12 items-center">
          
          {/* Left Content - Enhanced */}
          <div className="space-y-6 animate-slideInLeft">
            {/* Quote icon */}
            <div className="relative">
              <FaQuoteLeft className="text-4xl text-blue-200 absolute -top-2 -left-2" />
              <p className="text-gray-600 text-lg leading-relaxed pl-12 relative z-10">
                We work tirelessly for the education and welfare of underprivileged students 
                through various projects and donations, creating lasting impact in communities.
              </p>
              <FaQuoteRight className="text-4xl text-blue-200 absolute -bottom-2 -right-2" />
            </div>

            {/* Key Points */}
            <div className="grid grid-cols-2 gap-4 mt-8">
              <div className="flex items-center gap-3 p-3 bg-blue-50 rounded-xl hover:bg-blue-100 transition-all duration-300 transform hover:scale-105">
                <div className="w-10 h-10 bg-blue-500 rounded-lg flex items-center justify-center text-white">
                  <FaGraduationCap />
                </div>
                <div>
                  <p className="font-semibold text-gray-800">Education</p>
                  <p className="text-xs text-gray-500">For all children</p>
                </div>
              </div>
              
              <div className="flex items-center gap-3 p-3 bg-green-50 rounded-xl hover:bg-green-100 transition-all duration-300 transform hover:scale-105">
                <div className="w-10 h-10 bg-green-500 rounded-lg flex items-center justify-center text-white">
                  <FaHandsHelping />
                </div>
                <div>
                  <p className="font-semibold text-gray-800">Welfare</p>
                  <p className="text-xs text-gray-500">Community support</p>
                </div>
              </div>
              
              <div className="flex items-center gap-3 p-3 bg-purple-50 rounded-xl hover:bg-purple-100 transition-all duration-300 transform hover:scale-105">
                <div className="w-10 h-10 bg-purple-500 rounded-lg flex items-center justify-center text-white">
                  <MdPeople />
                </div>
                <div>
                  <p className="font-semibold text-gray-800">Community</p>
                  <p className="text-xs text-gray-500">Strong together</p>
                </div>
              </div>
              
              <div className="flex items-center gap-3 p-3 bg-orange-50 rounded-xl hover:bg-orange-100 transition-all duration-300 transform hover:scale-105">
                <div className="w-10 h-10 bg-orange-500 rounded-lg flex items-center justify-center text-white">
                  <BsGraphUp />
                </div>
                <div>
                  <p className="font-semibold text-gray-800">Impact</p>
                  <p className="text-xs text-gray-500">Measurable results</p>
                </div>
              </div>
            </div>

            {/* Trust indicators */}
            <div className="flex items-center gap-4 mt-6">
              <div className="flex items-center gap-1">
                <MdVerified className="text-green-500" />
                <span className="text-sm text-gray-600">Registered NGO</span>
              </div>
              <div className="flex items-center gap-1">
                <MdVerified className="text-green-500" />
                <span className="text-sm text-gray-600">80G Certified</span>
              </div>
              <div className="flex items-center gap-1">
                <MdVerified className="text-green-500" />
                <span className="text-sm text-gray-600">12A Approved</span>
              </div>
            </div>
          </div>

          {/* Right Stats - Enhanced */}
          <div className="grid grid-cols-3 gap-6 text-center animate-slideInRight">
            {/* Projects Card */}
            <div className="group relative bg-white rounded-2xl shadow-xl p-8 transform hover:scale-105 transition-all duration-500 hover:shadow-2xl overflow-hidden">
              <div className="absolute top-0 right-0 w-24 h-24 bg-blue-100 rounded-full -mr-12 -mt-12 group-hover:scale-150 transition-transform duration-500"></div>
              <div className="relative">
                <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg transform group-hover:rotate-6 transition-transform duration-300">
                  <span className="text-3xl text-white">📋</span>
                </div>
                <h3 className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-blue-800 bg-clip-text text-transparent">
                  12
                </h3>
                <p className="text-sm text-gray-600 mt-2 font-medium">Active Projects</p>
                <div className="mt-3 text-xs text-blue-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  +3 this month
                </div>
              </div>
            </div>

            {/* Donations Card */}
            <div className="group relative bg-white rounded-2xl shadow-xl p-8 transform hover:scale-105 transition-all duration-500 hover:shadow-2xl overflow-hidden">
              <div className="absolute top-0 right-0 w-24 h-24 bg-green-100 rounded-full -mr-12 -mt-12 group-hover:scale-150 transition-transform duration-500"></div>
              <div className="relative">
                <div className="w-16 h-16 bg-gradient-to-br from-green-500 to-green-600 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg transform group-hover:rotate-6 transition-transform duration-300">
                  <span className="text-3xl text-white">💰</span>
                </div>
                <h3 className="text-3xl font-bold bg-gradient-to-r from-green-600 to-green-800 bg-clip-text text-transparent">
                  35K
                </h3>
                <p className="text-sm text-gray-600 mt-2 font-medium">Donations</p>
                <div className="mt-3 text-xs text-green-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  ₹2.5L+ raised
                </div>
              </div>
            </div>

            {/* Beneficiaries Card */}
            <div className="group relative bg-white rounded-2xl shadow-xl p-8 transform hover:scale-105 transition-all duration-500 hover:shadow-2xl overflow-hidden">
              <div className="absolute top-0 right-0 w-24 h-24 bg-purple-100 rounded-full -mr-12 -mt-12 group-hover:scale-150 transition-transform duration-500"></div>
              <div className="relative">
                <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-purple-600 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg transform group-hover:rotate-6 transition-transform duration-300">
                  <span className="text-3xl text-white">👥</span>
                </div>
                <h3 className="text-3xl font-bold bg-gradient-to-r from-purple-600 to-purple-800 bg-clip-text text-transparent">
                  540+
                </h3>
                <p className="text-sm text-gray-600 mt-2 font-medium">Beneficiaries</p>
                <div className="mt-3 text-xs text-purple-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  Lives changed
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Story Section - New but complementary */}
        <div className="mt-20 grid md:grid-cols-3 gap-6">
          <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-2xl p-6 transform hover:scale-105 transition-all duration-300">
            <div className="w-12 h-12 bg-blue-500 rounded-xl flex items-center justify-center mb-4">
              <span className="text-2xl text-white">2015</span>
            </div>
            <h4 className="font-semibold text-gray-800 mb-2">Founded</h4>
            <p className="text-sm text-gray-600">Started with a mission to educate 100 children</p>
          </div>
          
          <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-2xl p-6 transform hover:scale-105 transition-all duration-300">
            <div className="w-12 h-12 bg-green-500 rounded-xl flex items-center justify-center mb-4">
              <span className="text-2xl text-white">50+</span>
            </div>
            <h4 className="font-semibold text-gray-800 mb-2">Volunteers</h4>
            <p className="text-sm text-gray-600">Dedicated team working across communities</p>
          </div>
          
          <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-2xl p-6 transform hover:scale-105 transition-all duration-300">
            <div className="w-12 h-12 bg-purple-500 rounded-xl flex items-center justify-center mb-4">
              <span className="text-2xl text-white">5</span>
            </div>
            <h4 className="font-semibold text-gray-800 mb-2">Cities</h4>
            <p className="text-sm text-gray-600">Expanding our reach across the region</p>
          </div>
        </div>

        {/* CTA - Enhanced */}
        <div className="mt-20 relative">
          {/* Background decoration */}
          <div className="absolute inset-0 bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 rounded-3xl transform skew-y-1"></div>
          
          <div className="relative bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 rounded-3xl py-16 px-8 text-center text-white shadow-2xl overflow-hidden">
            {/* Decorative circles */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-white rounded-full opacity-10 transform translate-x-32 -translate-y-32"></div>
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-white rounded-full opacity-10 transform -translate-x-32 translate-y-32"></div>
            
            <div className="relative z-10">
              <h3 className="text-3xl md:text-4xl font-bold mb-4">
                Together, We Can Make a Difference! 🤝
              </h3>
              
              <p className="text-lg opacity-90 mb-8 max-w-2xl mx-auto">
                Join us in our mission to create lasting impact in communities. 
                Every contribution, big or small, helps transform lives.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <button 
                  onClick={() => navigate("/donations")}
                  className="group inline-flex items-center gap-2 bg-white text-blue-600 px-8 py-4 rounded-full font-semibold hover:bg-gray-100 transition-all duration-300 transform hover:scale-105 shadow-xl"
                >
                  <span>Donate Now</span>
                  <FaArrowRight className="group-hover:translate-x-1 transition-transform" />
                </button>
                
                <button 
                  onClick={() => navigate("/contact")}
                  className="group inline-flex items-center gap-2 bg-transparent border-2 border-white text-white px-8 py-4 rounded-full font-semibold hover:bg-white hover:text-blue-600 transition-all duration-300 transform hover:scale-105"
                >
                  <span>Volunteer With Us</span>
                  <MdVolunteerActivism className="group-hover:scale-110 transition-transform" />
                </button>
              </div>

              {/* Stats row in CTA */}
              <div className="flex justify-center gap-8 mt-8">
                <div>
                  <p className="text-2xl font-bold">10+</p>
                  <p className="text-xs opacity-80">Years of Service</p>
                </div>
                <div>
                  <p className="text-2xl font-bold">1000+</p>
                  <p className="text-xs opacity-80">Families Helped</p>
                </div>
                <div>
                  <p className="text-2xl font-bold">50+</p>
                  <p className="text-xs opacity-80">Schools Supported</p>
                </div>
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
        @keyframes slideInLeft {
          from {
            opacity: 0;
            transform: translateX(-50px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }
        .animate-slideInLeft {
          animation: slideInLeft 0.8s ease-out forwards;
        }
        @keyframes slideInRight {
          from {
            opacity: 0;
            transform: translateX(50px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }
        .animate-slideInRight {
          animation: slideInRight 0.8s ease-out forwards;
        }
      `}</style>
    </section>
  );
};

export default About;