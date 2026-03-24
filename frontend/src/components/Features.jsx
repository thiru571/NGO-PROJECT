import React from "react";
import { useNavigate } from "react-router-dom";
import { 
  FaProjectDiagram, 
  FaMoneyBillWave, 
  FaChartLine, 
  FaUsers, 
  FaArrowRight,
  FaRocket,
  FaShieldAlt
} from "react-icons/fa";
import { BsFillLightningFill } from "react-icons/bs";

const features = [
  {
    title: "Project Management",
    desc: "Add, Update, Track Projects",
    shortDesc: "End-to-end project tracking",
    icon: "📋",
    reactIcon: FaProjectDiagram,
    color: "from-blue-500 to-indigo-600",
    lightColor: "bg-blue-100",
    textColor: "text-blue-600",
    stats: "24 Active",
    link: "/projects",
  },
  {
    title: "Donation Tracking",
    desc: "Secure & Transparent",
    shortDesc: "Real-time donation monitoring",
    icon: "💰",
    reactIcon: FaMoneyBillWave,
    color: "from-green-500 to-emerald-600",
    lightColor: "bg-green-100",
    textColor: "text-green-600",
    stats: "₹50K+",
    link: "/donations",
  },
  {
    title: "Impact Analysis",
    desc: "Visual Reports & Analytics",
    shortDesc: "Data-driven insights",
    icon: "📊",
    reactIcon: FaChartLine,
    color: "from-purple-500 to-pink-600",
    lightColor: "bg-purple-100",
    textColor: "text-purple-600",
    stats: "12 Metrics",
    link: "/impact-analysis",
  },
  {
    title: "Beneficiary Management",
    desc: "Students & Communities",
    shortDesc: "Track beneficiaries",
    icon: "👥",
    reactIcon: FaUsers,
    color: "from-orange-500 to-red-600",
    lightColor: "bg-orange-100",
    textColor: "text-orange-600",
    stats: "500+ Lives",
    link: "/beneficiaries",
  }
];

const Features = () => {
  const navigate = useNavigate();

  return (
    <section id="features" className="py-24 bg-gradient-to-b from-gray-50 to-white relative overflow-hidden">
      
      {/* Decorative background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-blue-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-purple-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-green-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-4000"></div>
        
        {/* Simple pattern overlay instead of SVG grid */}
        <div className="absolute inset-0 bg-gray-100 opacity-20" style={{ 
          backgroundImage: 'radial-gradient(circle at 1px 1px, gray 1px, transparent 0)',
          backgroundSize: '40px 40px'
        }}></div>
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-gradient-to-r from-blue-100 to-purple-100 px-4 py-2 rounded-full mb-4 shadow-sm">
            <BsFillLightningFill className="text-blue-600" />
            <span className="text-sm font-medium text-blue-600">Why Choose Us</span>
          </div>
          
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Our{" "}
            <span className="bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
              Core Features
            </span>
          </h2>
          
          <div className="w-24 h-1 bg-gradient-to-r from-blue-400 to-purple-400 mx-auto rounded-full mb-6"></div>
          
          <p className="text-gray-600 max-w-2xl mx-auto text-lg">
            Powerful tools designed to help NGOs manage, track, and analyze their impact effectively
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-4 sm:grid-cols-2 gap-8">
          {features.map((item, index) => {
            const IconComponent = item.reactIcon;
            
            return (
              <div
                key={index}
                onClick={() => navigate(item.link)}
                className="group relative bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 cursor-pointer transform hover:-translate-y-2 overflow-hidden animate-fadeInUp"
                style={{ animationDelay: `${index * 150}ms` }}
              >
                {/* Gradient overlay on hover */}
                <div className={`absolute inset-0 bg-gradient-to-br ${item.color} opacity-0 group-hover:opacity-10 transition-opacity duration-500`}></div>
                
                {/* Top accent bar */}
                <div className={`h-1.5 w-full bg-gradient-to-r ${item.color}`}></div>
                
                <div className="p-8 relative">
                  {/* Icon with background */}
                  <div className="relative mb-6">
                    <div className={`w-16 h-16 ${item.lightColor} rounded-2xl flex items-center justify-center transform group-hover:scale-110 group-hover:rotate-6 transition-all duration-500 shadow-lg`}>
                      <span className="text-3xl group-hover:scale-110 transition-transform duration-500">
                        {item.icon}
                      </span>
                    </div>
                    
                    {/* Floating badge */}
                    <div className="absolute -top-2 -right-2 w-8 h-8 bg-gradient-to-br from-gray-800 to-gray-900 rounded-full flex items-center justify-center text-white text-xs font-bold shadow-lg opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                      {index + 1}
                    </div>
                  </div>

                  {/* Content */}
                  <h3 className={`text-xl font-bold mb-2 group-hover:${item.textColor} transition-colors duration-300`}>
                    {item.title}
                  </h3>
                  
                  <p className="text-gray-500 text-sm mb-3 leading-relaxed">
                    {item.desc}
                  </p>
                  
                  {/* Short description that appears on hover */}
                  <p className="text-xs text-gray-400 mb-4 transform translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
                    {item.shortDesc}
                  </p>

                  {/* Stats indicator */}
                  <div className="flex items-center justify-between mt-4 pt-4 border-t border-gray-100">
                    <span className={`text-xs font-semibold ${item.textColor} bg-opacity-10 px-2 py-1 rounded-full ${item.lightColor}`}>
                      {item.stats}
                    </span>
                    
                    {/* Arrow indicator */}
                    <div className={`w-8 h-8 rounded-full ${item.lightColor} flex items-center justify-center transform group-hover:translate-x-1 transition-transform duration-300`}>
                      <FaArrowRight className={`text-sm ${item.textColor}`} />
                    </div>
                  </div>

                  {/* Shine effect on hover */}
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white to-transparent opacity-0 group-hover:opacity-20 transform -translate-x-full group-hover:translate-x-full transition-all duration-1000"></div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-16">
          <button 
            onClick={() => navigate("/projects")}
            className="inline-flex items-center gap-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white px-8 py-4 rounded-full font-semibold hover:from-blue-700 hover:to-purple-700 transition-all duration-300 shadow-lg shadow-blue-600/25 hover:shadow-blue-600/40 transform hover:scale-105 group"
          >
            <span>Explore All Features</span>
            <FaRocket className="group-hover:rotate-12 transition-transform duration-300" />
          </button>
          
          <p className="text-sm text-gray-500 mt-4 flex items-center justify-center gap-2">
            <FaShieldAlt className="text-green-500" />
            <span>Trusted by 500+ NGOs worldwide</span>
          </p>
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
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-fadeInUp {
          animation: fadeInUp 0.6s ease-out forwards;
          opacity: 0;
        }
      `}</style>
    </section>
  );
};

export default Features;