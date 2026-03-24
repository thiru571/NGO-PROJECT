import React, { useEffect, useState } from "react";
import HeroSection from "../components/HeroSection";
import Features from "../components/Features";
import About from "../components/About";
import Footer from "../components/Footer";
import { FaArrowUp, FaHeart, FaHandsHelping, FaChartLine, FaUsers } from "react-icons/fa";
import { BsFillLightningFill } from "react-icons/bs";

const Home = () => {
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [activeSection, setActiveSection] = useState("hero");

  useEffect(() => {
    const handleScroll = () => {
      // Show scroll to top button after scrolling down
      if (window.scrollY > 500) {
        setShowScrollTop(true);
      } else {
        setShowScrollTop(false);
      }

      // Update active section based on scroll position
      const sections = ["hero", "features", "about"];
      const scrollPosition = window.scrollY + 200;

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const { offsetTop, offsetHeight } = element;
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  };

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="relative bg-gradient-to-b from-white via-gray-50 to-white">
      {/* Decorative background elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
        <div className="absolute top-20 left-10 w-72 h-72 bg-green-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-float"></div>
        <div className="absolute bottom-20 right-10 w-72 h-72 bg-blue-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-float animation-delay-2000"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-purple-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-float animation-delay-4000"></div>
      </div>

      {/* Progress bar */}
      <div className="fixed top-0 left-0 w-full h-1 bg-gradient-to-r from-green-400 via-blue-400 to-purple-400 z-50 transform origin-left transition-transform duration-300"></div>

      {/* Floating Navigation Dots */}
      <div className="fixed right-8 top-1/2 transform -translate-y-1/2 z-50 hidden lg:block">
        <div className="flex flex-col gap-3">
          {[
            { id: "hero", label: "Hero", icon: "🏠" },
            { id: "features", label: "Features", icon: "✨" },
            { id: "about", label: "About", icon: "ℹ️" }
          ].map((item) => (
            <button
              key={item.id}
              onClick={() => scrollToSection(item.id)}
              className="group relative flex items-center"
            >
              <span className={`absolute right-8 px-3 py-1 bg-gray-900 text-white text-sm rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300 whitespace-nowrap`}>
                {item.label}
              </span>
              <div className={`w-3 h-3 rounded-full transition-all duration-300 ${
                activeSection === item.id
                  ? 'bg-green-500 scale-150 shadow-lg shadow-green-500/50'
                  : 'bg-gray-300 hover:bg-gray-400'
              }`}></div>
            </button>
          ))}
        </div>
      </div>

      {/* Main Content with spacing */}
      <div className="relative z-10">
        {/* Hero Section with ID */}
        <section id="hero" className="scroll-mt-24">
          <HeroSection />
        </section>

        {/* Quick Stats Banner */}
        <div className="bg-gradient-to-r from-green-600 via-blue-600 to-purple-600 text-white py-6 shadow-lg">
          <div className="max-w-7xl mx-auto px-6">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="text-center transform hover:scale-110 transition-transform duration-300">
                <p className="text-2xl font-bold">500+</p>
                <p className="text-xs opacity-90">Active NGOs</p>
              </div>
              <div className="text-center transform hover:scale-110 transition-transform duration-300">
                <p className="text-2xl font-bold">10k+</p>
                <p className="text-xs opacity-90">Projects</p>
              </div>
              <div className="text-center transform hover:scale-110 transition-transform duration-300">
                <p className="text-2xl font-bold">50k+</p>
                <p className="text-xs opacity-90">Beneficiaries</p>
              </div>
              <div className="text-center transform hover:scale-110 transition-transform duration-300">
                <p className="text-2xl font-bold">₹2Cr+</p>
                <p className="text-xs opacity-90">Donations</p>
              </div>
            </div>
          </div>
        </div>

        {/* Features Section with ID */}
        <section id="features" className="scroll-mt-24 py-12 relative">
          {/* Decorative divider */}
          <div className="absolute top-0 left-0 w-full h-32 bg-gradient-to-b from-white to-transparent"></div>
          
          <div className="relative z-10">
            <div className="text-center mb-12 px-6">
              <div className="inline-flex items-center gap-2 bg-green-100 text-green-700 px-4 py-2 rounded-full mb-4">
                <BsFillLightningFill className="text-green-600" />
                <span className="text-sm font-medium">Why Choose Us</span>
              </div>
              <h2 className="text-4xl font-bold bg-gradient-to-r from-green-600 to-blue-600 bg-clip-text text-transparent">
                Powerful Features for NGOs
              </h2>
              <div className="w-24 h-1 bg-gradient-to-r from-green-400 to-blue-400 mx-auto rounded-full mt-4"></div>
            </div>
            <Features />
          </div>
        </section>

        {/* About Section with ID */}
        <section id="about" className="scroll-mt-24 py-12 relative">
          {/* Decorative elements */}
          <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-gray-300 to-transparent"></div>
          
          <div className="relative z-10">
            <div className="text-center mb-12 px-6">
              <div className="inline-flex items-center gap-2 bg-purple-100 text-purple-700 px-4 py-2 rounded-full mb-4">
                <FaHeart className="text-purple-600" />
                <span className="text-sm font-medium">Our Mission</span>
              </div>
              <h2 className="text-4xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                Making a Difference Together
              </h2>
              <div className="w-24 h-1 bg-gradient-to-r from-purple-400 to-pink-400 mx-auto rounded-full mt-4"></div>
            </div>
            <About />
          </div>
        </section>

        {/* Call to Action Section */}
        <section className="py-16 bg-gradient-to-r from-green-600 via-blue-600 to-purple-600 text-white">
          <div className="max-w-4xl mx-auto text-center px-6">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Ready to Transform Your NGO?
            </h2>
            <p className="text-lg opacity-90 mb-8">
              Join thousands of NGOs already using our platform to create lasting impact
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="px-8 py-3 bg-white text-blue-600 rounded-full font-semibold hover:bg-gray-100 transform hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-xl">
                Get Started Free
              </button>
              <button className="px-8 py-3 border-2 border-white text-white rounded-full font-semibold hover:bg-white hover:text-blue-600 transform hover:scale-105 transition-all duration-300">
                Watch Demo
              </button>
            </div>
          </div>
        </section>

        {/* Footer */}
        <Footer />
      </div>

      {/* Scroll to Top Button */}
      <button
        onClick={scrollToTop}
        className={`fixed bottom-8 right-8 w-12 h-12 bg-gradient-to-r from-green-500 to-blue-500 text-white rounded-full shadow-lg hover:shadow-xl transform transition-all duration-500 z-50 flex items-center justify-center group ${
          showScrollTop ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0'
        }`}
      >
        <FaArrowUp className="text-xl group-hover:animate-bounce" />
      </button>

      {/* Floating Action Button (Mobile) */}
      <div className="fixed bottom-8 left-8 md:hidden z-50">
        <button className="w-12 h-12 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-full shadow-lg flex items-center justify-center">
          <FaHandsHelping />
        </button>
      </div>

      {/* Add custom CSS for animations */}
      <style jsx>{`
        @keyframes float {
          0% { transform: translate(0px, 0px) scale(1); }
          33% { transform: translate(30px, -50px) scale(1.1); }
          66% { transform: translate(-20px, 20px) scale(0.9); }
          100% { transform: translate(0px, 0px) scale(1); }
        }
        .animate-float {
          animation: float 15s infinite ease-in-out;
        }
        .animation-delay-2000 {
          animation-delay: 2s;
        }
        .animation-delay-4000 {
          animation-delay: 4s;
        }
        @keyframes slideIn {
          from {
            opacity: 0;
            transform: translateX(-20px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }
        .section-title {
          animation: slideIn 0.5s ease-out forwards;
        }
        @keyframes pulse {
          0%, 100% { transform: scale(1); }
          50% { transform: scale(1.05); }
        }
        .animate-pulse-slow {
          animation: pulse 3s infinite;
        }
      `}</style>
    </div>
  );
};

export default Home;