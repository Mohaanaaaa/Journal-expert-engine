import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { BookOpen, Eye, Menu, X } from 'lucide-react';

const Header = () => {
  const location = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = React.useState(false);
  
  const isActive = (path: string) => {
    return location.pathname === path;
  };

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  return (
    <header className="bg-white shadow-sm border-b">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Logo and Title */}
          <div className="flex items-center space-x-2 lg:space-x-3 flex-1 lg:flex-none">
            <Link to="/" className="flex items-center space-x-3">
              <img 
                src="/Logo.png" 
                alt="Journal Logo" 
                className="w-10 h-10 lg:w-12 lg:h-12 object-contain"
              />
              <div className="hidden sm:block">
                <h1 className="text-sm lg:text-lg font-bold text-gray-900 leading-tight">
                  International Journal of Jnana Shakti Academic
                </h1>
                <div className="text-xs text-gray-600 mt-1">
                  ISSN: 2456-7890 | ISBN: 978-81-123456-7-8
                </div>
              </div>
            </Link>
          </div>

          {/* Mobile menu button */}
          <div className="lg:hidden">
            <button
              onClick={toggleMobileMenu}
              className="p-2 rounded-md text-gray-700 hover:text-purple-600 hover:bg-gray-100 transition-colors"
            >
              {isMobileMenuOpen ? (
                <X className="w-6 h-6" />
              ) : (
                <Menu className="w-6 h-6" />
              )}
            </button>
          </div>

          {/* Navigation */}
          <nav className="hidden lg:flex items-center space-x-3 xl:space-x-4">
            <Link 
              to="/" 
              className={`font-medium transition-colors text-sm px-2 py-1 rounded ${
                isActive('/') ? 'text-blue-600 bg-blue-50' : 'text-gray-700 hover:text-blue-600'
              }`}
            >
              Home
            </Link>
            <Link 
              to="/about-us" 
              className={`font-medium transition-colors text-sm px-2 py-1 rounded ${
                isActive('/about-us') ? 'text-purple-600 bg-purple-50' : 'text-gray-700 hover:text-purple-600'
              }`}
            >
              About Us
            </Link>
            <Link 
              to="/editorial-board" 
              className={`font-medium transition-colors text-sm px-2 py-1 rounded ${
                isActive('/editorial-board') ? 'text-purple-600 bg-purple-50' : 'text-gray-700 hover:text-purple-600'
              }`}
            >
              Editorial Board
            </Link>
            <Link 
              to="/archives" 
              className={`font-medium transition-colors text-sm px-2 py-1 rounded ${
                isActive('/archives') ? 'text-purple-600 bg-purple-50' : 'text-gray-700 hover:text-purple-600'
              }`}
            >
              Archives
            </Link>
            <Link 
              to="/contact-us" 
              className={`font-medium transition-colors text-sm px-2 py-1 rounded ${
                isActive('/contact-us') ? 'text-purple-600 bg-purple-50' : 'text-gray-700 hover:text-purple-600'
              }`}
            >
              Contact Us
            </Link>
            <Link 
              to="/admin-login" 
              className={`font-medium transition-colors flex items-center text-sm px-2 py-1 rounded ${
                isActive('/admin-login') ? 'text-purple-600 bg-purple-50' : 'text-gray-700 hover:text-purple-600'
              }`}
            >
              <Eye className="w-4 h-4 mr-1" />
              Admin
            </Link>
            <Link 
              to="/submit-paper"
              className="bg-purple-700 text-white px-3 py-2 rounded-md hover:bg-purple-800 transition-colors font-medium text-sm"
            >
              Submit Paper
            </Link>
          </nav>
        </div>

        {/* Mobile Navigation Menu */}
        {isMobileMenuOpen && (
          <div className="lg:hidden border-t border-gray-200 bg-white">
            <div className="px-2 pt-2 pb-3 space-y-1">
              <Link
                to="/"
                onClick={() => setIsMobileMenuOpen(false)}
                className={`block px-3 py-2 rounded-md text-base font-medium transition-colors ${
                  isActive('/') ? 'text-blue-600 bg-blue-50' : 'text-gray-700 hover:text-blue-600 hover:bg-gray-50'
                }`}
              >
                Home
              </Link>
              <Link
                to="/about-us"
                onClick={() => setIsMobileMenuOpen(false)}
                className={`block px-3 py-2 rounded-md text-base font-medium transition-colors ${
                  isActive('/about-us') ? 'text-purple-600 bg-purple-50' : 'text-gray-700 hover:text-purple-600 hover:bg-gray-50'
                }`}
              >
                About Us
              </Link>
              <Link
                to="/editorial-board"
                onClick={() => setIsMobileMenuOpen(false)}
                className={`block px-3 py-2 rounded-md text-base font-medium transition-colors ${
                  isActive('/editorial-board') ? 'text-purple-600 bg-purple-50' : 'text-gray-700 hover:text-purple-600 hover:bg-gray-50'
                }`}
              >
                Editorial Board
              </Link>
              <Link
                to="/archives"
                onClick={() => setIsMobileMenuOpen(false)}
                className={`block px-3 py-2 rounded-md text-base font-medium transition-colors ${
                  isActive('/archives') ? 'text-purple-600 bg-purple-50' : 'text-gray-700 hover:text-purple-600 hover:bg-gray-50'
                }`}
              >
                Archives
              </Link>
              <Link
                to="/contact-us"
                onClick={() => setIsMobileMenuOpen(false)}
                className={`block px-3 py-2 rounded-md text-base font-medium transition-colors ${
                  isActive('/contact-us') ? 'text-purple-600 bg-purple-50' : 'text-gray-700 hover:text-purple-600 hover:bg-gray-50'
                }`}
              >
                Contact Us
              </Link>
              <Link
                to="/admin-login"
                onClick={() => setIsMobileMenuOpen(false)}
                className={`flex items-center px-3 py-2 rounded-md text-base font-medium transition-colors ${
                  isActive('/admin-login') ? 'text-purple-600 bg-purple-50' : 'text-gray-700 hover:text-purple-600 hover:bg-gray-50'
                }`}
              >
                <Eye className="w-4 h-4 mr-2" />
                Admin
              </Link>
              <Link
                to="/submit-paper"
                onClick={() => setIsMobileMenuOpen(false)}
                className="block w-full text-left bg-purple-700 text-white px-3 py-2 rounded-md hover:bg-purple-800 transition-colors font-medium mt-4"
              >
                Submit Paper
              </Link>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;