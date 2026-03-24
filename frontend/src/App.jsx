import React from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";

import Login from "./pages/login";
import Register from "./pages/Register"; // register import

import Home from "./pages/Home";
import About from "./pages/About";
import Projects from "./pages/ProjectManagement";
import Donations from "./pages/DonationTracking";
import ImpactAnalysis from "./pages/ImpactAnalysis";
import Beneficiaries from "./pages/BeneficiaryManagement";
import Contact from "./pages/Contact";
import ProfileView from "./pages/ProfileView";
import Settings from "./pages/Settings";

import Navbar from "./components/Navbar";

/* Protected Route */
const PrivateRoute = ({ children }) => {
  const isLoggedIn = localStorage.getItem("isLoggedIn");
  return isLoggedIn ? children : <Navigate to="/" />;
};

function App() {
  return (
    <Router>
      <Routes>

        {/* Public Pages */}
        <Route path="/" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* Home */}
        <Route
          path="/home"
          element={
            <PrivateRoute>
              <Navbar />
              <Home />
            </PrivateRoute>
          }
        />

        {/* About */}
        <Route
          path="/about"
          element={
            <PrivateRoute>
              <Navbar />
              <About />
            </PrivateRoute>
          }
        />

        {/* Project Management */}
        <Route
          path="/projects"
          element={
            <PrivateRoute>
              <Navbar />
              <Projects />
            </PrivateRoute>
          }
        />

        {/* Donation Tracking */}
        <Route
          path="/donations"
          element={
            <PrivateRoute>
              <Navbar />
              <Donations />
            </PrivateRoute>
          }
        />

        {/* Impact Analysis */}
        <Route
          path="/impact-analysis"
          element={
            <PrivateRoute>
              <Navbar />
              <ImpactAnalysis />
            </PrivateRoute>
          }
        />

        {/* Beneficiary Management */}
        <Route
          path="/beneficiaries"
          element={
            <PrivateRoute>
              <Navbar />
              <Beneficiaries />
            </PrivateRoute>
          }
        />

        {/* Contact */}
        <Route
          path="/contact"
          element={
            <PrivateRoute>
              <Navbar />
              <Contact />
            </PrivateRoute>
          }
        />

        {/* Profile */}
        <Route
          path="/profile"
          element={
            <PrivateRoute>
              <Navbar />
              <ProfileView />
            </PrivateRoute>
          }
        />

        {/* Settings */}
        <Route
          path="/settings"
          element={
            <PrivateRoute>
              <Navbar />
              <Settings />
            </PrivateRoute>
          }
        />

      </Routes>
    </Router>
  );
}

export default App;