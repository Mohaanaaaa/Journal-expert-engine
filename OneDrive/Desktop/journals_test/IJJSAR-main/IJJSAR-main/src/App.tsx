import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './pages/Home';
import AboutUs from './pages/AboutUs';
import EditorialBoard from './pages/EditorialBoard';
import Archives from './pages/Archives';
import ContactUs from './pages/ContactUs';
import SubmitPaper from './pages/SubmitPaper';
import AdminLogin from './pages/AdminLogin';
import AdminDashboard from './pages/AdminDashboard';

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gray-50">
        <Header />
        
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about-us" element={<AboutUs />} />
          <Route path="/editorial-board" element={<EditorialBoard />} />
          <Route path="/archives" element={<Archives />} />
          <Route path="/contact-us" element={<ContactUs />} />
          <Route path="/submit-paper" element={<SubmitPaper />} />
          <Route path="/admin-login" element={<AdminLogin />} />
          <Route path="/admin-dashboard" element={<AdminDashboard />} />
        </Routes>
        
        <Footer />
      </div>
    </Router>
  );
}

export default App;