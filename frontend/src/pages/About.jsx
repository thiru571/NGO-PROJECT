import React from "react";
import { FaHeart, FaGlobe, FaChartLine, FaHandsHelping, FaLeaf, FaUsers, FaRocket, FaAward, FaQuoteRight } from "react-icons/fa";
import { MdVerified, MdOutlineTouchApp } from "react-icons/md";
import { BsGraphUp } from "react-icons/bs";

const About = () => {
  return (
    <div className="pt-28 bg-gradient-to-b from-gray-50 to-white min-h-screen">
      {/* Decorative background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-green-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-blue-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-purple-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-4000"></div>
      </div>

      <div className="max-w-6xl mx-auto px-6 relative z-10">
        {/* Header Section with Enhanced Design */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-green-100 text-green-700 px-4 py-2 rounded-full mb-6">
            <FaHeart className="text-green-600 animate-pulse" />
            <span className="text-sm font-medium">Making a Difference Together</span>
          </div>
          
          <h1 className="text-5xl md:text-6xl font-bold mb-6">
            <span className="bg-gradient-to-r from-green-600 via-emerald-600 to-teal-600 bg-clip-text text-transparent">
              About Our NGO System
            </span>
          </h1>
          
          <div className="w-24 h-1 bg-gradient-to-r from-green-400 to-teal-400 mx-auto rounded-full mb-8"></div>
          
          <p className="text-gray-600 text-lg max-w-3xl mx-auto leading-relaxed">
            The <span className="font-semibold text-green-600">NGO Impact Assessment System</span> is designed to help organizations
            manage projects, track donations, monitor beneficiaries and measure
            the real-world impact of their social initiatives.
          </p>
        </div>

        {/* Stats Section - New Addition but keeping original elements */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-16">
          <div className="bg-white/80 backdrop-blur-sm rounded-xl p-4 text-center shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105">
            <p className="text-3xl font-bold text-green-600">500+</p>
            <p className="text-sm text-gray-600">NGOs Trust Us</p>
          </div>
          <div className="bg-white/80 backdrop-blur-sm rounded-xl p-4 text-center shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105">
            <p className="text-3xl font-bold text-blue-600">10k+</p>
            <p className="text-sm text-gray-600">Projects Managed</p>
          </div>
          <div className="bg-white/80 backdrop-blur-sm rounded-xl p-4 text-center shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105">
            <p className="text-3xl font-bold text-purple-600">50k+</p>
            <p className="text-sm text-gray-600">Beneficiaries</p>
          </div>
          <div className="bg-white/80 backdrop-blur-sm rounded-xl p-4 text-center shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105">
            <p className="text-3xl font-bold text-orange-600">₹2Cr+</p>
            <p className="text-sm text-gray-600">Donations Tracked</p>
          </div>
        </div>

        {/* Main Cards - Enhanced with better design */}
        <div className="grid md:grid-cols-3 gap-8 mb-16">
          {/* Mission Card */}
          <div className="group relative bg-white rounded-2xl shadow-xl p-8 text-center transform hover:scale-105 transition-all duration-300 hover:shadow-2xl overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-green-100 rounded-full -mr-16 -mt-16 group-hover:scale-150 transition-transform duration-500"></div>
            <div className="relative">
              <div className="w-20 h-20 bg-gradient-to-br from-green-100 to-green-200 rounded-2xl flex items-center justify-center mx-auto mb-6 transform group-hover:rotate-6 transition-transform duration-300">
                <FaRocket className="text-4xl text-green-600" />
              </div>
              <h3 className="text-2xl font-bold mb-4 text-gray-800">Our Mission</h3>
              <div className="w-12 h-1 bg-green-500 mx-auto mb-4 rounded-full"></div>
              <p className="text-gray-600 leading-relaxed">
                To empower NGOs with digital tools that help them manage
                resources efficiently and create measurable social impact.
              </p>
              <div className="mt-6 flex justify-center gap-2">
                <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></span>
                <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse animation-delay-200"></span>
                <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse animation-delay-400"></span>
              </div>
            </div>
          </div>

          {/* Vision Card */}
          <div className="group relative bg-white rounded-2xl shadow-xl p-8 text-center transform hover:scale-105 transition-all duration-300 hover:shadow-2xl overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-blue-100 rounded-full -mr-16 -mt-16 group-hover:scale-150 transition-transform duration-500"></div>
            <div className="relative">
              <div className="w-20 h-20 bg-gradient-to-br from-blue-100 to-blue-200 rounded-2xl flex items-center justify-center mx-auto mb-6 transform group-hover:rotate-6 transition-transform duration-300">
                <FaGlobe className="text-4xl text-blue-600" />
              </div>
              <h3 className="text-2xl font-bold mb-4 text-gray-800">Our Vision</h3>
              <div className="w-12 h-1 bg-blue-500 mx-auto mb-4 rounded-full"></div>
              <p className="text-gray-600 leading-relaxed">
                Building a transparent and accountable ecosystem where every
                donation and project contributes to sustainable development.
              </p>
              <div className="mt-6 flex justify-center gap-2">
                <span className="w-2 h-2 bg-blue-400 rounded-full animate-pulse"></span>
                <span className="w-2 h-2 bg-blue-400 rounded-full animate-pulse animation-delay-200"></span>
                <span className="w-2 h-2 bg-blue-400 rounded-full animate-pulse animation-delay-400"></span>
              </div>
            </div>
          </div>

          {/* Impact Card */}
          <div className="group relative bg-white rounded-2xl shadow-xl p-8 text-center transform hover:scale-105 transition-all duration-300 hover:shadow-2xl overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-purple-100 rounded-full -mr-16 -mt-16 group-hover:scale-150 transition-transform duration-500"></div>
            <div className="relative">
              <div className="w-20 h-20 bg-gradient-to-br from-purple-100 to-purple-200 rounded-2xl flex items-center justify-center mx-auto mb-6 transform group-hover:rotate-6 transition-transform duration-300">
                <BsGraphUp className="text-4xl text-purple-600" />
              </div>
              <h3 className="text-2xl font-bold mb-4 text-gray-800">Our Impact</h3>
              <div className="w-12 h-1 bg-purple-500 mx-auto mb-4 rounded-full"></div>
              <p className="text-gray-600 leading-relaxed">
                Through proper impact assessment, NGOs can understand how their
                initiatives improve education, healthcare and community welfare.
              </p>
              <div className="mt-6 flex justify-center gap-2">
                <span className="w-2 h-2 bg-purple-400 rounded-full animate-pulse"></span>
                <span className="w-2 h-2 bg-purple-400 rounded-full animate-pulse animation-delay-200"></span>
                <span className="w-2 h-2 bg-purple-400 rounded-full animate-pulse animation-delay-400"></span>
              </div>
            </div>
          </div>
        </div>

        {/* Values Section - New addition to enhance but keep original */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-center mb-10">
            <span className="bg-gradient-to-r from-green-600 to-teal-600 bg-clip-text text-transparent">
              Our Core Values
            </span>
          </h2>
          
          <div className="grid md:grid-cols-4 gap-6">
            <div className="flex items-center gap-4 bg-white p-4 rounded-xl shadow-md hover:shadow-lg transition-all duration-300">
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                <FaHeart className="text-2xl text-green-600" />
              </div>
              <div>
                <h4 className="font-semibold">Transparency</h4>
                <p className="text-sm text-gray-500">Clear and open</p>
              </div>
            </div>
            
            <div className="flex items-center gap-4 bg-white p-4 rounded-xl shadow-md hover:shadow-lg transition-all duration-300">
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                <FaUsers className="text-2xl text-blue-600" />
              </div>
              <div>
                <h4 className="font-semibold">Community First</h4>
                <p className="text-sm text-gray-500">People centered</p>
              </div>
            </div>
            
            <div className="flex items-center gap-4 bg-white p-4 rounded-xl shadow-md hover:shadow-lg transition-all duration-300">
              <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
                <FaLeaf className="text-2xl text-purple-600" />
              </div>
              <div>
                <h4 className="font-semibold">Sustainability</h4>
                <p className="text-sm text-gray-500">Long-term impact</p>
              </div>
            </div>
            
            <div className="flex items-center gap-4 bg-white p-4 rounded-xl shadow-md hover:shadow-lg transition-all duration-300">
              <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center">
                <FaAward className="text-2xl text-orange-600" />
              </div>
              <div>
                <h4 className="font-semibold">Excellence</h4>
                <p className="text-sm text-gray-500">Quality focused</p>
              </div>
            </div>
          </div>
        </div>

        {/* Testimonial Section - New but complementary */}
        <div className="bg-gradient-to-r from-green-50 to-teal-50 rounded-3xl p-8 mb-16 relative overflow-hidden">
          <div className="absolute top-0 right-0 text-8xl opacity-10 text-green-600">
            <FaQuoteRight />
          </div>
          <div className="relative z-10">
            <div className="flex items-center gap-4 mb-4">
              <div className="w-16 h-16 bg-gradient-to-r from-green-500 to-teal-500 rounded-full flex items-center justify-center text-white text-2xl font-bold">
                NK
              </div>
              <div>
                <h4 className="font-semibold text-lg">NGO Partner</h4>
                <p className="text-sm text-gray-600">Community Leader</p>
              </div>
            </div>
            <p className="text-gray-700 italic text-lg">
              "This platform has transformed how we manage our projects and track our impact. 
              It's intuitive, powerful, and truly helps us make a difference."
            </p>
            <div className="mt-4 flex gap-1">
              {[1,2,3,4,5].map(star => (
                <span key={star} className="text-yellow-400">★</span>
              ))}
            </div>
          </div>
        </div>

        {/* Call to Action */}
        <div className="text-center mb-16">
          <h2 className="text-2xl font-bold mb-4">Ready to Make an Impact?</h2>
          <p className="text-gray-600 mb-6">Join hundreds of NGOs already using our platform</p>
          <button className="bg-gradient-to-r from-green-600 to-teal-600 text-white px-8 py-3 rounded-full font-semibold hover:from-green-700 hover:to-teal-700 transition-all duration-300 shadow-lg shadow-green-600/25 hover:shadow-green-600/40 transform hover:scale-105">
            Get Started Today
          </button>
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

export default About;