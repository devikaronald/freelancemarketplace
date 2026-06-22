import React from 'react';

function Dashboard() {
  return (
    <div className="p-8 max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold text-gray-800 mb-2">User Dashboard</h1>
      <p className="text-gray-500">Welcome back! This is your personal dashboard.</p>
      
      <ul className="mt-6 space-y-2">
        <li className="p-3 bg-white shadow rounded-lg border text-gray-700">My Projects</li>
        <li className="p-3 bg-white shadow rounded-lg border text-gray-700">My Bids</li>
        <li className="p-3 bg-white shadow rounded-lg border text-gray-700">Messages</li>
      </ul>
    </div>
  );
}

export default Dashboard;