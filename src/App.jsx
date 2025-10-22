import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { LearningProvider } from "./context/LearningContext";
import { AuthProvider } from "./context/AuthContext"; // Add AuthProvider
import Navbar from "./components/layout/Navbar";
import Footer from "./components/layout/Footer";
import Home from "./pages/Home";
import Courses from "./pages/Courses";
import Login from "./pages/Login"; // Import Login page
import Signup from "./pages/Signup";
import Dashboard from "./pages/Dashboard";
import LearningPath from "./pages/LearningPath"; // Import Signup page
import "./styles/globals.css";

function App() {
  return (
    <AuthProvider>
      {" "}
      {/* Wrap with AuthProvider */}
      <LearningProvider>
        <Router>
          <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
            <Navbar />
            <main className="container mx-auto px-4 py-8">
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/courses" element={<Courses />} />
                <Route path="/learning-path" element={<LearningPath />} />
                <Route path="/dashboard" element={<Dashboard />} />
                <Route path="/login" element={<Login />} />
                <Route path="/signup" element={<Signup />} />
              </Routes>
            </main>
            <Footer />
          </div>
        </Router>
      </LearningProvider>
    </AuthProvider>
  );
}

export default App;
