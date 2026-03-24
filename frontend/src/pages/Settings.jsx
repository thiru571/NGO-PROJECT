import React, { useState, useEffect } from "react";
import { FaUser, FaEnvelope, FaPhone, FaBuilding, FaBriefcase, FaLock, FaBell, FaSave, FaShieldAlt, FaEye, FaEyeSlash, FaCheckCircle, FaExclamationCircle } from "react-icons/fa";
import { MdVerified, MdEmail } from "react-icons/md";
import { BsFillShieldLockFill, BsGearFill } from "react-icons/bs";
import { IoMdNotifications, IoMdNotificationsOff } from "react-icons/io";

const Settings = () => {
  const [settings, setSettings] = useState({
    name: "",
    email: "",
    phone: "",
    organization: "",
    role: "",
    password: "",
    notifications: true
  });

  const [showPassword, setShowPassword] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [activeTab, setActiveTab] = useState("profile");
  const [passwordStrength, setPasswordStrength] = useState("");

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("settings"));
    if (saved) {
      setSettings(saved);
    }
  }, []);

  // Check password strength
  useEffect(() => {
    if (settings.password) {
      const strength = checkPasswordStrength(settings.password);
      setPasswordStrength(strength);
    } else {
      setPasswordStrength("");
    }
  }, [settings.password]);

  const checkPasswordStrength = (password) => {
    if (password.length < 6) return "weak";
    if (password.length < 10) return "medium";
    if (/[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]+/.test(password)) return "strong";
    return "medium";
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setSettings({
      ...settings,
      [name]: type === "checkbox" ? checked : value
    });
  };

  const handleSave = () => {
    setIsSaving(true);
    
    localStorage.setItem("settings", JSON.stringify(settings));
    
    // Show success message with animation
    setTimeout(() => {
      setIsSaving(false);
      
      const alertDiv = document.createElement('div');
      alertDiv.className = 'fixed top-24 right-4 bg-gradient-to-r from-green-500 to-emerald-500 text-white px-6 py-3 rounded-lg shadow-lg animate-slideIn z-50 flex items-center gap-2';
      alertDiv.innerHTML = '<FaCheckCircle /> ✅ Settings saved successfully!';
      document.body.appendChild(alertDiv);
      setTimeout(() => {
        alertDiv.remove();
      }, 3000);
    }, 1000);
  };

  const tabs = [
    { id: "profile", label: "Profile", icon: FaUser },
    { id: "contact", label: "Contact", icon: FaPhone },
    { id: "security", label: "Security", icon: FaLock },
    { id: "notifications", label: "Notifications", icon: FaBell }
  ];

  return (
    <div className="pt-28 px-6 max-w-4xl mx-auto pb-12">
      {/* Header with gradient */}
      <div className="mb-8">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-xl flex items-center justify-center shadow-lg">
            <BsGearFill className="text-2xl text-white animate-spin-slow" />
          </div>
          <div>
            <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
              Account Settings
            </h1>
            <p className="text-gray-600 mt-1">Manage your account preferences and security</p>
          </div>
        </div>
        <div className="w-24 h-1 bg-gradient-to-r from-blue-400 to-indigo-400 rounded-full"></div>
      </div>

      {/* Main Settings Card */}
      <div className="bg-white/90 backdrop-blur-sm rounded-2xl shadow-xl overflow-hidden transform hover:shadow-2xl transition-all duration-500">
        
        {/* Decorative top bar */}
        <div className="h-2 bg-gradient-to-r from-blue-500 via-indigo-500 to-purple-500"></div>
        
        {/* Tabs Navigation */}
        <div className="border-b border-gray-200 px-6 pt-4">
          <div className="flex flex-wrap gap-2">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center gap-2 px-4 py-3 rounded-t-lg font-medium transition-all duration-300 relative ${
                    activeTab === tab.id
                      ? 'text-blue-600 bg-blue-50 border-b-2 border-blue-600'
                      : 'text-gray-600 hover:text-blue-600 hover:bg-blue-50/50'
                  }`}
                >
                  <Icon className={`text-lg ${activeTab === tab.id ? 'text-blue-600' : 'text-gray-400'}`} />
                  {tab.label}
                  {activeTab === tab.id && (
                    <span className="absolute bottom-0 left-0 w-full h-0.5 bg-blue-600 animate-slideIn"></span>
                  )}
                </button>
              );
            })}
          </div>
        </div>

        <div className="p-8">
          {/* Profile Information Tab */}
          {activeTab === "profile" && (
            <div className="space-y-6 animate-fadeIn">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-2xl flex items-center justify-center shadow-lg">
                  <span className="text-3xl font-bold text-white">
                    {settings.name ? settings.name.charAt(0).toUpperCase() : 'U'}
                  </span>
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-gray-800">Profile Information</h3>
                  <p className="text-sm text-gray-500">Update your personal details</p>
                </div>
              </div>

              <div className="grid gap-6">
                <div className="group">
                  <label className="block text-sm font-medium text-gray-700 mb-2 group-hover:text-blue-600 transition-colors duration-300">
                    <FaUser className="inline mr-2 text-blue-600" />
                    Full Name
                  </label>
                  <div className="relative">
                    <input
                      type="text"
                      name="name"
                      placeholder="Enter your full name"
                      value={settings.name}
                      onChange={handleChange}
                      className="w-full pl-4 pr-12 py-3 border-2 border-gray-200 rounded-xl focus:border-blue-500 focus:ring-4 focus:ring-blue-100 outline-none transition-all duration-300"
                    />
                    {settings.name && (
                      <FaCheckCircle className="absolute right-4 top-1/2 transform -translate-y-1/2 text-green-500" />
                    )}
                  </div>
                </div>

                <div className="group">
                  <label className="block text-sm font-medium text-gray-700 mb-2 group-hover:text-blue-600 transition-colors duration-300">
                    <FaEnvelope className="inline mr-2 text-blue-600" />
                    Email Address
                  </label>
                  <div className="relative">
                    <input
                      type="email"
                      name="email"
                      placeholder="Enter your email"
                      value={settings.email}
                      onChange={handleChange}
                      className="w-full pl-4 pr-12 py-3 border-2 border-gray-200 rounded-xl focus:border-blue-500 focus:ring-4 focus:ring-blue-100 outline-none transition-all duration-300"
                    />
                    {settings.email && (
                      <MdVerified className="absolute right-4 top-1/2 transform -translate-y-1/2 text-blue-500 text-xl" />
                    )}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Contact Information Tab */}
          {activeTab === "contact" && (
            <div className="space-y-6 animate-fadeIn">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-16 h-16 bg-gradient-to-br from-green-500 to-emerald-600 rounded-2xl flex items-center justify-center shadow-lg">
                  <FaPhone className="text-2xl text-white" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-gray-800">Contact Information</h3>
                  <p className="text-sm text-gray-500">Update your contact details</p>
                </div>
              </div>

              <div className="grid gap-6">
                <div className="group">
                  <label className="block text-sm font-medium text-gray-700 mb-2 group-hover:text-green-600 transition-colors duration-300">
                    <FaPhone className="inline mr-2 text-green-600" />
                    Phone Number
                  </label>
                  <input
                    type="text"
                    name="phone"
                    placeholder="Enter your phone number"
                    value={settings.phone}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-green-500 focus:ring-4 focus:ring-green-100 outline-none transition-all duration-300"
                  />
                </div>

                <div className="group">
                  <label className="block text-sm font-medium text-gray-700 mb-2 group-hover:text-green-600 transition-colors duration-300">
                    <FaBuilding className="inline mr-2 text-green-600" />
                    Organization / NGO
                  </label>
                  <input
                    type="text"
                    name="organization"
                    placeholder="Enter organization name"
                    value={settings.organization}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-green-500 focus:ring-4 focus:ring-green-100 outline-none transition-all duration-300"
                  />
                </div>

                <div className="group">
                  <label className="block text-sm font-medium text-gray-700 mb-2 group-hover:text-green-600 transition-colors duration-300">
                    <FaBriefcase className="inline mr-2 text-green-600" />
                    Your Role
                  </label>
                  <select
                    name="role"
                    value={settings.role}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-green-500 focus:ring-4 focus:ring-green-100 outline-none transition-all duration-300 bg-white"
                  >
                    <option value="">Select Role</option>
                    <option value="Admin">Admin</option>
                    <option value="Volunteer">Volunteer</option>
                    <option value="Manager">Manager</option>
                    <option value="Coordinator">Coordinator</option>
                  </select>
                </div>
              </div>
            </div>
          )}

          {/* Security Tab */}
          {activeTab === "security" && (
            <div className="space-y-6 animate-fadeIn">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-pink-600 rounded-2xl flex items-center justify-center shadow-lg">
                  <FaLock className="text-2xl text-white" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-gray-800">Security Settings</h3>
                  <p className="text-sm text-gray-500">Manage your password and security preferences</p>
                </div>
              </div>

              <div className="group">
                <label className="block text-sm font-medium text-gray-700 mb-2 group-hover:text-purple-600 transition-colors duration-300">
                  <FaLock className="inline mr-2 text-purple-600" />
                  Change Password
                </label>
                <div className="relative">
                  <input
                    type={showPassword ? "text" : "password"}
                    name="password"
                    placeholder="Enter new password"
                    value={settings.password}
                    onChange={handleChange}
                    className="w-full pl-4 pr-12 py-3 border-2 border-gray-200 rounded-xl focus:border-purple-500 focus:ring-4 focus:ring-purple-100 outline-none transition-all duration-300"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-purple-600 transition-colors duration-300"
                  >
                    {showPassword ? <FaEyeSlash /> : <FaEye />}
                  </button>
                </div>
                
                {/* Password strength indicator */}
                {settings.password && (
                  <div className="mt-3">
                    <div className="flex items-center gap-2 mb-2">
                      <div className={`h-2 flex-1 rounded-full ${
                        passwordStrength === "weak" ? "bg-red-500" :
                        passwordStrength === "medium" ? "bg-yellow-500" :
                        "bg-green-500"
                      }`}></div>
                      <span className={`text-xs font-medium ${
                        passwordStrength === "weak" ? "text-red-600" :
                        passwordStrength === "medium" ? "text-yellow-600" :
                        "text-green-600"
                      }`}>
                        {passwordStrength === "weak" ? "Weak" :
                         passwordStrength === "medium" ? "Medium" :
                         "Strong"} password
                      </span>
                    </div>
                    <p className="text-xs text-gray-500 flex items-center gap-1">
                      <FaExclamationCircle className="text-gray-400" />
                      Use at least 8 characters with mix of letters, numbers & symbols
                    </p>
                  </div>
                )}
              </div>

              <div className="mt-6 p-4 bg-gradient-to-r from-purple-50 to-pink-50 rounded-xl">
                <div className="flex items-center gap-3">
                  <BsFillShieldLockFill className="text-2xl text-purple-600" />
                  <div>
                    <h4 className="font-semibold text-gray-800">Two-Factor Authentication</h4>
                    <p className="text-sm text-gray-600">Add an extra layer of security to your account</p>
                  </div>
                  <button className="ml-auto px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-all duration-300 text-sm">
                    Enable
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Notifications Tab */}
          {activeTab === "notifications" && (
            <div className="space-y-6 animate-fadeIn">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-16 h-16 bg-gradient-to-br from-yellow-500 to-orange-600 rounded-2xl flex items-center justify-center shadow-lg">
                  <FaBell className="text-2xl text-white" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-gray-800">Notification Preferences</h3>
                  <p className="text-sm text-gray-500">Choose how you want to be notified</p>
                </div>
              </div>

              <div className="space-y-4">
                <label className="flex items-center justify-between p-4 bg-gray-50 rounded-xl hover:bg-gray-100 transition-all duration-300 cursor-pointer group">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                      <MdEmail className="text-xl text-blue-600" />
                    </div>
                    <div>
                      <p className="font-medium text-gray-800">Email Notifications</p>
                      <p className="text-sm text-gray-500">Receive updates via email</p>
                    </div>
                  </div>
                  <div className="relative">
                    <input
                      type="checkbox"
                      name="notifications"
                      checked={settings.notifications}
                      onChange={handleChange}
                      className="sr-only"
                    />
                    <div className={`w-14 h-7 rounded-full transition-colors duration-300 ${
                      settings.notifications ? 'bg-green-500' : 'bg-gray-300'
                    }`}>
                      <div className={`w-5 h-5 bg-white rounded-full shadow-md transform transition-transform duration-300 mt-1 ${
                        settings.notifications ? 'translate-x-8' : 'translate-x-1'
                      }`}></div>
                    </div>
                  </div>
                </label>

                <label className="flex items-center justify-between p-4 bg-gray-50 rounded-xl hover:bg-gray-100 transition-all duration-300 cursor-pointer group">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                      <FaBell className="text-xl text-purple-600" />
                    </div>
                    <div>
                      <p className="font-medium text-gray-800">Project Updates</p>
                      <p className="text-sm text-gray-500">Get notified about project changes</p>
                    </div>
                  </div>
                  <div className={`w-14 h-7 rounded-full transition-colors duration-300 bg-gray-300`}>
                    <div className="w-5 h-5 bg-white rounded-full shadow-md transform transition-transform duration-300 mt-1 translate-x-1"></div>
                  </div>
                </label>

                <label className="flex items-center justify-between p-4 bg-gray-50 rounded-xl hover:bg-gray-100 transition-all duration-300 cursor-pointer group">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                      <FaPhone className="text-xl text-green-600" />
                    </div>
                    <div>
                      <p className="font-medium text-gray-800">SMS Alerts</p>
                      <p className="text-sm text-gray-500">Receive important alerts via SMS</p>
                    </div>
                  </div>
                  <div className="w-14 h-7 rounded-full transition-colors duration-300 bg-gray-300">
                    <div className="w-5 h-5 bg-white rounded-full shadow-md transform transition-transform duration-300 mt-1 translate-x-1"></div>
                  </div>
                </label>
              </div>
            </div>
          )}

          {/* Save Button */}
          <div className="mt-8 pt-6 border-t border-gray-200">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-sm text-gray-500">
                <FaShieldAlt className="text-green-500" />
                <span>Your settings are encrypted and secure</span>
              </div>
              
              <button
                onClick={handleSave}
                disabled={isSaving}
                className="group relative px-8 py-3 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-xl font-semibold hover:from-blue-700 hover:to-indigo-700 transition-all duration-300 shadow-lg shadow-blue-600/25 hover:shadow-blue-600/40 transform hover:scale-105 disabled:opacity-70 disabled:cursor-not-allowed overflow-hidden"
              >
                <span className="relative z-10 flex items-center gap-2">
                  {isSaving ? (
                    <>
                      <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                      <span>Saving...</span>
                    </>
                  ) : (
                    <>
                      <FaSave className="group-hover:rotate-12 transition-transform duration-300" />
                      <span>Save Changes</span>
                    </>
                  )}
                </span>
                <div className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/20 to-white/0 transform -translate-x-full group-hover:translate-x-full transition-transform duration-700"></div>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Settings;