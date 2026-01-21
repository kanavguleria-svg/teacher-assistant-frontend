import React from 'react'
import sample_data from '../assets/sample_data.json'
import TopicCard from '../components/topicCard'
import ListCard from '../components/listCard';

function HomePage() {
  return (
    <div className="flex min-h-screen bg-gray-50">
      {/* Left Side - 25% */}
      <div className="w-1/4 bg-white shadow-lg p-8">
        <div className="space-y-6">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">Sidebar</h2>
          <nav className="space-y-3">
            <div className="p-3 bg-blue-50 rounded-lg hover:bg-blue-100 transition-colors cursor-pointer">
              <p className="text-gray-700 font-medium">Dashboard</p>
            </div>
            <div className="p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors cursor-pointer">
              <p className="text-gray-700 font-medium">Students</p>
            </div>
            <div className="p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors cursor-pointer">
              <p className="text-gray-700 font-medium">Assignments</p>
            </div>
            <div className="p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors cursor-pointer">
              <p className="text-gray-700 font-medium">Reports</p>
            </div>
          </nav>
        </div>
      </div>

      {/* Right Side - 75% */}
      <div className="w-3/4 p-8">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl font-bold text-gray-900 mb-8">Home Page</h1>
          <ListCard topics={sample_data.topics} />
        </div>
      </div>
    </div>
  );
}

export default HomePage;