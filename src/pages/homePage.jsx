import React, { useEffect, useState } from 'react'
import axios from 'axios'
import TopicCard from '../components/topicCard'
import ListCard from '../components/listCard'

function HomePage() {
  const [topics, setTopics] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    const fetchChapterDetails = async () => {
      try {
        const formData = new FormData()
        formData.append('standard', '10')
        formData.append('subject', 'Maths')
        formData.append('chapter_id', 'bde8cfb8-732d-42c4-af0d-e88b79985fe8')

        const response = await axios.post(
          'http://127.0.0.1:8000/api/get_chapter_details',
          formData,
          {
            headers: {
              'Content-Type': 'multipart/form-data',
            },
          }
        )

        // Adjust this path if API response structure differs
        // console.log(response.data.chapter.topics)
        setTopics(response.data.chapter.topics)
      } catch (err) {
        setError('Failed to load chapter details')
        console.error(err)
      } finally {
        setLoading(false)
      }
    }

    fetchChapterDetails()
  }, [])

  return (
    <div className="flex min-h-screen bg-gray-50">
      {/* Left Side - 25% */}
      <div className="w-1/4 bg-white shadow-lg p-8">
        <div className="space-y-6">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">Sidebar</h2>
          <nav className="space-y-3">
            {['Dashboard', 'Students', 'Assignments', 'Reports'].map((item) => (
              <div
                key={item}
                className="p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors cursor-pointer"
              >
                <p className="text-gray-700 font-medium">{item}</p>
              </div>
            ))}
          </nav>
        </div>
      </div>

      {/* Right Side - 75% */}
      <div className="w-3/4 p-8">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl font-bold text-gray-900 mb-8">Home Page</h1>

          {loading && <p>Loading topics...</p>}
          {error && <p className="text-red-500">{error}</p>}

          {!loading && !error && <ListCard topics={topics} />}
        </div>
      </div>
    </div>
  )
}

export default HomePage
