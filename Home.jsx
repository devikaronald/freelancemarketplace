import React from 'react';
import { Link } from 'react-router-dom';

function Home() {
  return (
    <div className="min-h-[calc(100vh-4rem)] flex items-center justify-center bg-gray-50 px-4">
      <div className="max-w-3xl text-center space-y-6">
        
        {/* Main Badge */}
        <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-indigo-100 text-indigo-800">
          The Ultimate Freelance Hub
        </span>

        {/* Hero Title */}
        <h1 className="text-4xl sm:text-5xl font-extrabold text-gray-950 tracking-tight">
          Innovexa Freelance Marketplace
        </h1>
        
        {/* Subtitle Text */}
        <p className="text-lg text-gray-600 max-w-xl mx-auto">
          Connect freelancers with global clients, manage secure payments, and deploy projects faster.
        </p>

        {/* Dynamic Navigation Call to Actions */}
        <div className="pt-4 flex flex-col sm:flex-row gap-4 justify-center">
          <Link 
            to="/projects" 
            className="px-6 py-3 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold rounded-lg shadow-md transition-all text-center"
          >
            Browse Available Projects
          </Link>
          <Link 
            to="/register" 
            className="px-6 py-3 bg-white hover:bg-gray-100 text-gray-800 font-semibold rounded-lg border border-gray-300 shadow-sm transition-all text-center"
          >
            Create Your Account
          </Link>
        </div>

      </div>
    </div>
  );
}

export default Home; 