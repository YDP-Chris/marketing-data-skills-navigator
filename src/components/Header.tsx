import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="bg-brand-background shadow-sm border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-brand-text mb-3">
            Marketing Data Skills Navigator
          </h1>
          <p className="text-xl text-slate-600 mb-2 font-medium">
            Stop waiting for data. Start getting your own answers.
          </p>
          <p className="text-lg text-slate-500 mb-6">
            Interactive Python tutorials that turn hours of manual work into minutes of automation
          </p>
          <div className="flex flex-wrap justify-center gap-6 text-sm text-slate-600">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-brand-secondary rounded-full"></div>
              <span className="font-medium">Save 9+ hours per week</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-brand-primary rounded-full"></div>
              <span className="font-medium">Real marketing datasets</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-brand-accent rounded-full"></div>
              <span className="font-medium">No installation required</span>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;