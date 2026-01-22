import React, { useState } from 'react'

function TopicCard({ topic }) {
  const [openAccordion, setOpenAccordion] = useState(1)
  const [explanationOpenAccordion, setExplanationOpenAccordion] = useState(true)
  const [currentSlide, setCurrentSlide] = useState(0)

  // Get all main points arrays
  const mainPointsArrays = [topic.content_summary , topic.simplified_content]


  const toggleAccordion = (index) => {
    setOpenAccordion(openAccordion === index ? null : index)
  }

  const explanationToggleAccordion = (index) => {
    setExplanationOpenAccordion(!explanationOpenAccordion)
  }

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % mainPointsArrays.length)
  }

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + mainPointsArrays.length) % mainPointsArrays.length)
  }

  return (
    <div className="w-[70%] mx-auto p-6">
      {/* Topic Header */}
      <h1 className="text-4xl font-serif text-center text-gray-900 mb-6">
        {topic.topic_name}
      </h1>

      {/* Main Container with gray background */}
      <div className="bg-gray-300 rounded-3xl p-8 shadow-lg">

                {/* Explanation Section */}
                <div className="mb-6">
          {/* <h2 className="text-3xl font-serif text-gray-900 mb-4">
            Explanation
          </h2> */}
          
          {/* Pink Explanation Box - Toggleable */}
          <div className="bg-rose-300 rounded-3xl p-6 mb-6">
            <button
              onClick={() => explanationToggleAccordion(explanationOpenAccordion)}
              className="w-full text-left"
            >
              <div className="text-gray-900 leading-relaxed">
                {
                explanationOpenAccordion  && 
                (
                  <div className="space-y-4">
                    {/* Carousel Navigation */}
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-sm font-medium">
                        Section {currentSlide + 1} of {mainPointsArrays.length}
                      </span>
                      <div className="flex gap-2">
                        {mainPointsArrays.map((_, idx) => (
                          <div
                            key={idx}
                            className={`w-2 h-2 rounded-full ${
                              idx === currentSlide ? 'bg-gray-900' : 'bg-gray-500'
                            }`}
                          />
                        ))}
                      </div>
                    </div>

                    {/* Main Points List */}
                    <ul className="space-y-2">
                      {mainPointsArrays[currentSlide]?.map((point, idx) => (
                        <li key={idx} className="flex gap-2">
                          <span className="font-semibold">{idx + 1}.</span>
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>

                    {/* Navigation Buttons */}
                    {mainPointsArrays.length > 1 && (
                      <div className="flex justify-between pt-4">
                        <button
                          onClick={(e) => {
                            e.stopPropagation()
                            prevSlide()
                          }}
                          className="px-4 py-2 bg-rose-400 hover:bg-rose-500 rounded-full text-sm font-medium transition-colors"
                        >
                          ← Previous
                        </button>
                        <button
                          onClick={(e) => {
                            e.stopPropagation()
                            nextSlide()
                          }}
                          className="px-4 py-2 bg-rose-400 hover:bg-rose-500 rounded-full text-sm font-medium transition-colors"
                        >
                          Next →
                        </button>
                      </div>
                    )}
                  </div>
                )}
                {!explanationOpenAccordion && (
                  <p className="text-gray-800">Click to view explanation...</p>
                )}
              </div>
            </button>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="space-y-4">
          {/* Make it more easy Button */}
          <button
            onClick={() => toggleAccordion(2)}
            className="w-full bg-rose-300 hover:bg-rose-400 rounded-full py-4 px-6 text-center text-gray-900 font-medium transition-colors"
          >
            Make it more easy
          </button>
          
          {openAccordion === 2 && (
            <div className="bg-rose-200 rounded-2xl p-4 mb-4">
              <p className="text-gray-900">
                Click to simplify this topic for better understanding
                {topic.id}
              </p>
            </div>
          )}

          {/* Generate Questions Button */}
          <button
            onClick={() => toggleAccordion(3)}
            className="w-full bg-rose-300 hover:bg-rose-400 rounded-full py-4 px-6 text-center text-gray-900 font-medium transition-colors"
          >
            Generate Questions
          </button>
          
          {openAccordion === 3 && (
            <div className="bg-rose-200 rounded-2xl p-4 mb-4">
              <p className="text-gray-900">
                Generate practice questions based on this topic
              </p>
            </div>
          )}

          {/* Chat Here Button */}
          <button
            onClick={() => toggleAccordion(4)}
            className="w-full bg-rose-300 hover:bg-rose-400 rounded-full py-4 px-6 text-center text-gray-900 font-medium transition-colors"
          >
            Chat Here
          </button>
          
          {openAccordion === 4 && (
            <div className="bg-rose-200 rounded-2xl p-4">
              <p className="text-gray-900">
                Interactive chat feature coming soon
              </p>
            </div>
          )}
        </div>

      </div>
    </div>
  )
}

export default TopicCard