import React from 'react';
import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, BookOpen } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-gray-50 border-t mt-8 sm:mt-12">
      <div className="max-w-7xl mx-auto px-2 sm:px-4 lg:px-6 xl:px-8 py-8 sm:py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          {/* Quick Links */}
          <div>
            <h3 className="text-base sm:text-lg font-semibold text-purple-800 mb-3 sm:mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li><Link to="/" className="text-gray-600 hover:text-purple-600 transition-colors text-sm sm:text-base">Home</Link></li>
              <li><Link to="/about-us" className="text-gray-600 hover:text-purple-600 transition-colors text-sm sm:text-base">About Us</Link></li>
              <li><Link to="/editorial-board" className="text-gray-600 hover:text-purple-600 transition-colors text-sm sm:text-base">Editorial Board</Link></li>
              <li><Link to="/archives" className="text-gray-600 hover:text-purple-600 transition-colors text-sm sm:text-base">Archives</Link></li>
              <li><Link to="/contact-us" className="text-gray-600 hover:text-purple-600 transition-colors text-sm sm:text-base">Contact Us</Link></li>
              <li><Link to="/submit-paper" className="text-gray-600 hover:text-purple-600 transition-colors text-sm sm:text-base">Submit Your Paper</Link></li>
            </ul>
          </div>

          {/* Admin Area */}
          <div>
            <h3 className="text-base sm:text-lg font-semibold text-purple-800 mb-3 sm:mb-4">Admin Area</h3>
            <ul className="space-y-2">
              <li><Link to="/admin-login" className="text-gray-600 hover:text-purple-600 transition-colors text-sm sm:text-base">Admin Login</Link></li>
            </ul>
          </div>

          {/* Contact Information */}
          <div>
            <h3 className="text-base sm:text-lg font-semibold text-purple-800 mb-3 sm:mb-4">Contact Information</h3>
            <div className="space-y-3 text-sm text-gray-600">
              <div className="flex items-start">
                <Phone className="w-4 h-4 mr-2 mt-0.5 text-gray-500 flex-shrink-0" />
                <span className="break-all">+91 9986881177, 7204682715</span>
              </div>
              <div className="flex items-start">
                <Mail className="w-4 h-4 mr-2 mt-0.5 text-gray-500 flex-shrink-0" />
                <span className="break-all">editor@jnanashakti.com</span>
              </div>
              <div className="flex items-start">
                <MapPin className="w-4 h-4 mr-2 mt-0.5 text-gray-500 flex-shrink-0" />
                <div>
                  <p>International Journal of Jnana Shakti Academic</p>
                  <p>123 Academic Street</p>
                  <p>Bangalore, Karnataka 560001</p>
                  <p>India</p>
                </div>
              </div>
            </div>
          </div>

          {/* About Journal */}
          <div>
            <h3 className="text-base sm:text-lg font-semibold text-purple-800 mb-3 sm:mb-4">About Journal</h3>
            <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
              International Journal of Jnana Shakti Academic is a double blind peer reviewed refereed monthly 
              journal publishing high-quality research in management and social sciences.
            </p>
          </div>
        </div>

        <div className="border-t mt-6 sm:mt-8 pt-6 sm:pt-8 text-center">
          <p className="text-xs sm:text-sm text-gray-600">
            © 2025 International Journal of Jnana Shakti Academic. All rights reserved.
          </p>
          <div className="mt-4 text-xs text-gray-500 space-y-1">
            <p><strong>ISSN:</strong> 2456-7890</p>
            <p><strong>ISBN:</strong> 978-81-123456-7-8</p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;