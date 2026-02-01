import React, { useEffect, useState } from 'react'
import axios from 'axios'
import ChatComponent from './chatComponent'

function TopicCard({ topic , chapter}) {
  const [openAccordion, setOpenAccordion] = useState(1)
  const [explanationOpenAccordion, setExplanationOpenAccordion] = useState(true)
  const [currentSlide, setCurrentSlide] = useState(0)

  // states for make topic easier 
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const [simplifiedContent, setSimplifiedContent] = useState(
    topic.simplified_content || []
  )

  // states for generate questions
  const [questionsLoading, setQuestionsLoading] = useState(false)
  const [questionsError, setQuestionsError] = useState(null)
  const [generatedQuestions, setGeneratedQuestions] = useState([])
  const [openAccordionGenQuestion,setOpenAccordionGenQuestion] = useState(false)


  console.log("current slide ",currentSlide)

  const [mainPointsArrays,setMainPointsArrays] = useState([topic.content_summary , topic.simplified_content])

  useEffect(()=>{
    setMainPointsArrays([topic.content_summary , simplifiedContent])
  },[simplifiedContent])

  useEffect(() => {
    setCurrentSlide(1)
  }, [topic.id])

    // Get all main points arrays
  // const mainPointsArrays = [topic.content_summary , topic.simplified_content]


  const toggleAccordion = (index) => {
    setOpenAccordion(openAccordion === index ? null : index)
  }

  const explanationToggleAccordion = (index) => {
    setExplanationOpenAccordion(!explanationOpenAccordion)
  }

  const nextSlide = () => {
    setCurrentSlide(prev => {
      if (!mainPointsArrays.length && prev < mainPointsArrays.length) return 0
      return (prev + 1) % mainPointsArrays.length
    })
  }
  
  const prevSlide = () => {
    setCurrentSlide(prev => {
      if (!mainPointsArrays.length || prev == 0) return 0
      return (prev - 1 + mainPointsArrays.length) % mainPointsArrays.length
    })
  }

  const generateQuestions = async () => {
    try {
      setQuestionsError(null)
      setQuestionsLoading(true)
  
      const response = await axios.post(
        'http://127.0.0.1:8000/api/generate_test_for_chapter',
        {
          topic_id: topic.id,
        },
        {
          headers: { 'Content-Type': 'application/json' },
        }
      )
  
      setGeneratedQuestions(response.data.test || [])
      // setOpenAccordion(3)
      setOpenAccordionGenQuestion(!openAccordionGenQuestion)
    } catch (err) {
      setQuestionsError('Failed to generate questions')
    } finally {
      setQuestionsLoading(false)
    }
  }
  
  

  const makeTopicEasier = async () => {
    try {
      setError(null)
      setLoading(true)

  
      const formData = new FormData()
      formData.append('chapter_id', chapter)
      formData.append('topic_id',   topic.id)

  
      const response = await axios.post(
        'http://127.0.0.1:8000/api/make_topic_easier',
        formData
      )

      setSimplifiedContent(response.data.simplified_content)
  
      setOpenAccordion(2)

      setCurrentSlide(1) // move to simplified section
    } catch (err) {
      setError('Failed to simplify topic')
    } finally {
      setLoading(false)
    }
  }
  

  return (
    <div className="w-[70%] mx-auto p-6">
  
      {/* Main Container */}
      <div className="">
              {/* Topic Header */}
      <h1 className="text-4xl font-serif text-center text-slate-900 mb-6 mb-6 shadow  
                min-h-[50px] min-w-[800px]">
        {topic.topic_name}
      </h1>

        {/* Explanation Section */}
        <div className="mb-6 shadow p-4 max-h-[400px] min-w-[800px]
                overflow-y-auto">
          <div className="bg-blue-100 rounded-3xl p-6 mb-6">
            <button
              onClick={() => explanationToggleAccordion(explanationOpenAccordion)}
              className="w-full text-left min-h-[100px]"
            >
              <div className="text-slate-900 leading-relaxed">
                {explanationOpenAccordion && (
                  <div className="space-y-4">
  
                    {/* Carousel Header */}
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-sm font-medium text-slate-700">
                        Section {currentSlide + 1} of {mainPointsArrays.length}
                      </span>
                      <div className="flex gap-2">
                        {mainPointsArrays.map((_, idx) => (
                          <div
                            key={idx}
                            className={`w-2 h-2 rounded-full ${
                              idx === currentSlide
                                ? 'bg-blue-600'
                                : 'bg-blue-300'
                            }`}
                          />
                        ))}
                      </div>
                    </div>
  
                    {/* Points */}
                    <ul className="space-y-2">
                      {mainPointsArrays.length > currentSlide && mainPointsArrays[currentSlide]?.map((point, idx) => (
                        <li key={idx} className="flex gap-2">
                          <span className="font-semibold">{idx + 1}.</span>
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
  
                    {/* Navigation */}
                    {mainPointsArrays.length > 1 && (
                      <div className="flex justify-between pt-4">
                        <button
                          onClick={(e) => {
                            e.stopPropagation()
                            prevSlide()
                          }}
                          className="px-4 py-2 bg-blue-400 hover:bg-blue-500 text-white rounded-full text-sm font-medium transition"
                        >
                          ← Previous
                        </button>
                        
                        <button
                          onClick={(e) => {
                            e.stopPropagation()
                            nextSlide()
                          }}
                          className="px-4 py-2 bg-blue-400 hover:bg-blue-500 text-white rounded-full text-sm font-medium transition"
                        >
                          Next →
                        </button>
                      </div>
                    )}
                  </div>
                )}
  
                {!explanationOpenAccordion && (
                  <p className="text-slate-700">Click to view explanation...</p>
                )}
              </div>
            </button>
          </div>
        </div>
  
        {/* Action Buttons make it more simple */}
        <div className="space-y-2 max-h-[400px] min-w-[800px]
                overflow-y-auto">
          <button
            onClick={makeTopicEasier}
            disabled={loading}
            className="w-full bg-blue-500 hover:bg-blue-600 text-white rounded-full py-4 px-6 font-medium transition disabled:opacity-50"
          >
            {loading ? 'Simplifying...' : 'Make it more easy'}
          </button>

  
          <button
            onClick={() => toggleAccordion(4)}
            className="w-full bg-blue-400 hover:bg-blue-500 text-white rounded-full py-4 px-6 font-medium transition"
          >
            chat here 
          </button>
  
          {openAccordion === 4 && (
            <div className="bg-blue-200 rounded-2xl p-4 text-slate-900">
              <ChatComponent chapter_id={chapter} topic_id={topic.id} />
            </div>
          )}
        </div>

        {/* generate questoins  */}
        <div className="mt-2 min-h-[200px] max-h-[400px] min-w-[800px] 
                ">
            <button
                onClick={generateQuestions}
                disabled={questionsLoading}
                className="w-full bg-blue-400 hover:bg-blue-500 text-white rounded-full py-4 px-6 font-medium transition disabled:opacity-50 "
              >
                {questionsLoading ? 'Generating questions...' : 'Generate Questions'}
              </button>
      
              {openAccordionGenQuestion && 
              (
              <div className="bg-blue-200 rounded-2xl p-4 mb-4 text-slate-900 space-y-6 
                max-h-[400px] overflow-y-auto">
                {/* {console.log("hello ",generatedQuestions)} */}
                {questionsError && (
                  <p className="text-red-600 text-sm">{questionsError}</p>
                )}

                {generatedQuestions.length === 0 && !questionsLoading && (
                  <p>No questions generated yet.</p>
                )}

                {generatedQuestions.map((q, idx) => (
                  <div
                    key={q.id}
                    className="bg-white rounded-xl p-4 shadow space-y-3"
                  >
                    {/* Question */}
                    <div className="font-medium">
                      {idx + 1}. {q.question_text}
                    </div>

                    {/* Options */}
                    <ul className="space-y-1 pl-4">
                      {Object.entries(q.options).map(([key, value]) => (
                        <li
                          key={key}
                          className={`flex gap-2 ${
                            key === q.correct_answer
                              ? 'text-green-600 font-semibold'
                              : ''
                          }`}
                        >
                          <span>{key}.</span>
                          <span>{value}</span>
                        </li>
                      ))}
                    </ul>

                    {/* Explanation */}
                    <div className="text-sm text-slate-700 border-t pt-2">
                      <span className="font-semibold">Explanation:</span>{' '}
                      {q.explanation}
                    </div>

                    {/* Difficulty */}
                    <div className="text-xs text-slate-500">
                      Level: {q.level}
                    </div>
                  </div>
                ))}
              </div>
            )}

        </div>

      </div>
      <hr className="border-t border-gray-200"></hr>
    </div>
  )
}

export default TopicCard




// color pallet 
// Primary: Blue (learning, trust, calm)

// Secondary: Slate gray (clean typography)

// Background: White + light blue

// Feedback: Green (success), Red (error)