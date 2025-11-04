import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

// --- Page Imports ---
import HomePage from './pages/HomePage';
import Marketplace from './pages/Marketplace';
import ProjectDetail from './pages/ProjectDetail';
import Login from './pages/Auth/Login';
import Register from './pages/Auth/Register';
import AdminLogin from './pages/Auth/AdminLogin';
import ProjectOwnerDashboard from './pages/ProjectOwnerDashboard';
import BuyerDashboard from './pages/BuyerDashboard';
import AdminDashboard from './pages/AdminDashboard';
import Checkout from './pages/Checkout';
import ProjectVerification from './pages/ProjectVerification';
import AboutPage from './pages/AboutPage';
import OrderSuccessPage from './pages/OrderSuccessPage'; // NEW: Import the success page

// --- Component Imports ---
import Navbar from './components/Navbar';
import Footer from './components/Footer';

function App() {
  return (
    <Router>
      <Navbar />
      <main className="pt-20">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/marketplace" element={<Marketplace />} />
          <Route path="/project/:id" element={<ProjectDetail />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/admin-login" element={<AdminLogin />} />
          <Route path="/dashboard/owner" element={<ProjectOwnerDashboard />} />
          <Route path="/dashboard/buyer" element={<BuyerDashboard />} />
          <Route path="/dashboard/admin" element={<AdminDashboard />} />
          <Route path="/checkout" element={<Checkout />} />
          <Route path="/admin/verification/:id" element={<ProjectVerification />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/order-success" element={<OrderSuccessPage />} /> {/* NEW: Add the success route */}
        </Routes>
      </main>
      <Footer />
    </Router>
  );
}

export default App;