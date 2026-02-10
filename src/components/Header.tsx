import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="bg-white shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">
            Marketing Data Skills Navigator
          </h1>
          <p className="text-xl text-gray-600 mb-6">
            Learn data skills that actually help your marketing
          </p>
          <div className="flex flex-wrap justify-center gap-4 text-sm text-gray-500">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-success-green rounded-full"></div>
              <span>Save 2 hours per week</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-marketing-blue rounded-full"></div>
              <span>Find hidden campaign insights</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-attention-orange rounded-full"></div>
              <span>Automate boring reports</span>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;