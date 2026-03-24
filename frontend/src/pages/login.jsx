import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const Login = () => {

  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();

    const users = JSON.parse(localStorage.getItem("registeredUsers")) || [];

    /* ADMIN LOGIN */
    if (email === "vrtmmani6@gmail.com" && password === "rithuSAT@2630") {
      localStorage.setItem("isLoggedIn", "true");
      localStorage.setItem("userRole", "admin");
      localStorage.setItem("ngoEmail", email);
      navigate("/home");
      return;
    }

    /* USER LOGIN */
    const foundUser = users.find(
      (user) => user.email === email && user.password === password
    );

    if (foundUser) {
      localStorage.setItem("isLoggedIn", "true");
      localStorage.setItem("userRole", "user");
      localStorage.setItem("ngoEmail", email);
      navigate("/home");
    } else {
      alert("Invalid login credentials");
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white px-4 relative overflow-hidden">

      {/* Animated background */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-green-500 rounded-full blur-3xl opacity-10 animate-blob"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-blue-500 rounded-full blur-3xl opacity-10 animate-blob animation-delay-2000"></div>
      </div>

      {/* Title */}
      <div className="relative z-10 mb-8 text-center">
        <h1 className="text-5xl font-bold bg-gradient-to-r from-green-400 via-emerald-400 to-teal-400 bg-clip-text text-transparent">
          truDA  NGOs impact assessment platform
        </h1>
      </div>

      {/* Login Box */}
      <div className="relative z-10 bg-white/10 backdrop-blur-lg text-white shadow-2xl rounded-2xl p-8 w-96 border border-white/20">

        <h2 className="text-3xl font-bold mb-6 text-center text-green-400">
          Welcome Back
        </h2>

        <form onSubmit={handleLogin} className="space-y-5">

          {/* Email */}
          <div>
            <label className="text-sm">Email</label>
            <input
              type="email"
              placeholder="Enter email"
              className="w-full mt-1 bg-white/5 border border-white/10 rounded-lg px-4 py-3"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          {/* Password */}
          <div>
            <label className="text-sm">Password</label>
            <input
              type="password"
              placeholder="Enter password"
              className="w-full mt-1 bg-white/5 border border-white/10 rounded-lg px-4 py-3"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          {/* Login Button */}
          <button
            type="submit"
            className="w-full bg-green-500 py-3 rounded-lg hover:bg-green-600 transition"
          >
            Sign In
          </button>

          {/* Register */}
          <p className="text-center text-sm text-gray-300">
            Don't have an account?{" "}
            <button
              type="button"
              onClick={() => navigate("/register")}
              className="text-green-400 hover:text-green-300"
            >
              Create Account
            </button>
          </p>

        </form>
      </div>

      {/* Info */}
      <div className="relative z-10 mt-10 text-center max-w-xl">
        <p className="text-gray-300">
          This platform helps NGOs manage projects, track donations,
          monitor beneficiaries and analyze the real impact of
          social initiatives.
        </p>
      </div>

      <style>{`
        @keyframes blob {
          0% { transform: translate(0px,0px) scale(1); }
          33% { transform: translate(30px,-50px) scale(1.1); }
          66% { transform: translate(-20px,20px) scale(0.9); }
          100% { transform: translate(0px,0px) scale(1); }
        }
        .animate-blob {
          animation: blob 7s infinite;
        }
        .animation-delay-2000 {
          animation-delay: 2s;
        }
      `}</style>

    </div>
  );
};

export default Login;