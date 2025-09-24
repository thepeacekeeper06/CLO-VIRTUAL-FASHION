
import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="bg-white/80 backdrop-blur-md sticky top-0 z-40 border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center">
            <a href="#" className="text-2xl font-bold text-gray-800">
              CLO
            </a>
            <nav className="hidden md:flex items-center space-x-8 ml-10">
              {['Product', 'Pricing', 'Solution', 'Learn', 'Support', 'Assets'].map((item) => (
                <a key={item} href="#" className="text-sm font-medium text-gray-600 hover:text-gray-900 transition-colors">
                  {item}
                </a>
              ))}
            </nav>
          </div>
          <div className="flex items-center space-x-4">
            <button className="hidden sm:inline-block px-5 py-2 border border-blue-500 text-blue-500 rounded-md text-sm font-semibold hover:bg-blue-500 hover:text-white transition-colors">
              START FREE TRIAL
            </button>
            <a href="#" className="text-sm font-medium text-gray-600 hover:text-gray-900">
              Sign In
            </a>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
