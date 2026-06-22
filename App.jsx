import React from 'react';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import Projects from './pages/Projects';
import Dashboard from './pages/Dashboard';
import Admin from './pages/Admin';

function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-gray-50 flex flex-col font-sans">
        
        {/* Global Navigation Header */}
        <nav className="bg-slate-900 text-white shadow-md sticky top-0 z-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between h-16">
              
              {/* App Logo */}
              <div className="flex-shrink-0">
                <Link to="/" className="text-xl font-extrabold tracking-wider text-indigo-400 hover:text-indigo-300 transition-colors">
                  INNOVEXA
                </Link>
              </div>

              {/* Navigation Links Links */}
              <div className="flex space-x-2 sm:space-x-4 text-sm font-medium">
                <Link to="/" className="hover:bg-slate-800 px-3 py-2 rounded-md transition-colors">Home</Link>
                <Link to="/projects" className="hover:bg-slate-800 px-3 py-2 rounded-md transition-colors">Browse Jobs</Link>
                <Link to="/dashboard" className="hover:bg-slate-800 px-3 py-2 rounded-md transition-colors">Dashboard</Link>
                <Link to="/admin" className="hover:bg-slate-800 text-red-400 px-3 py-2 rounded-md transition-colors">Admin</Link>
                <Link to="/login" className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-md transition-all shadow-sm">Login</Link>
              </div>

            </div>
          </div>
        </nav>

        {/* Dynamic Route Content Area */}
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/projects" element={<Projects />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/admin" element={<Admin />} />
          </Routes>
        </main>

      </div>
    </BrowserRouter>
  );
}

export default App;