import React from 'react'
import TopicCard from './topicCard'
import ChatComponent from './chatComponent'

function ListCard({ topics , chapter ,chapter_name }) {

  if (!topics || topics.length === 0) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="text-center">
          <svg className="w-16 h-16 mx-auto text-gray-400 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
          </svg>
          <h3 className="text-lg font-semibold text-gray-700">No Topics Available</h3>
          <p className="text-sm text-gray-500 mt-2">Please add some topics to get started</p>
        </div>
      </div>
    )
  }

  return (
    <div className="w-full">
      {/* Header */}
      <div className="mb-12">
        <h1 className="text-3xl font-bold text-gray-800 mb-2">
          Chapter : {chapter_name}
        </h1>
        <p className="text-gray-600">
          Explore {topics.length} {topics.length === 1 ? 'topic' : 'topics'} in this chapter
        </p>
      </div>

      {/* Topics List */}
      <div className="space-y-6">
        {topics.map((topic, index) => (
          <div 
            key={index}
            className="transform transition-all duration-300 hover:scale-[1.02]"
          >
            <TopicCard topic={topic} chapter = {chapter} />
          </div>
        ))}
      </div>
    </div>
  )
}

export default ListCard