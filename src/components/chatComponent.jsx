import React, { useState } from 'react'
import axios  from 'axios';

function ChatComponent(props) {
  const {chapter_id , topic_id} = props;
  const [messages, setMessages] = useState([
    { role: 'assistant', content: 'Hi 👋 How can I help you today?' },
  ])
  const [input, setInput] = useState('')

  const handleSend = () => {
    if (!input.trim()) return

    // axios.post('http://127.0.0.1:8000/api/chat', {
    //   message: input,
    // }).then((response) => {
    //   setMessages((prev) => [
    //     ...prev,
    //     { role: 'user', content: input },
    //     {
    //       role: 'assistant',
    //       content: response.data.response,
    //     },
    //   ])
    // }).catch((error) => {
    //   console.error('Error sending message:', error)
    // })

    const sendMessage = async () => {
      try {
        const response = await axios.post(
          'http://127.0.0.1:8000/api/ask_topic_question',
          {
            question_text: input,
            topic_id,
            chapter_id
          }
        )
        console.log('this is reposse data of chat ',response.data)
    
        setMessages((prev) => [
          ...prev,
          { role: 'user', content: input },
          {
            role: 'assistant',
            content: response.data.answer,
          },
        ])
      } catch (error) {
        console.error('Error sending message:', error)
      }
    }
    sendMessage();
    setInput('')
  }

  return (
    <div className="flex flex-col w-full max-w-4xl mx-auto rounded-xl border border-slate-200 bg-white shadow-sm">
      
      {/* Header */}
      <div className="px-4 py-3 border-b bg-blue-600 text-white rounded-t-xl">
        <h2 className="text-lg font-semibold">Chat Assistant</h2>
        <p className="text-sm text-blue-100">Learning • Trust • Calm</p>
      </div>

      {/* Chat Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-blue-50">
        {messages.map((msg, index) => (
          <div
            key={index}
            className={`max-w-[80%] px-4 py-2 rounded-lg text-sm ${
              msg.role === 'user'
                ? 'ml-auto bg-blue-600 text-white'
                : 'mr-auto bg-white text-slate-700 border'
            }`}
          >
            {msg.content}
          </div>
        ))}
      </div>

      {/* Input Box */}
      <div className="p-3 border-t bg-white flex gap-2">
        <input
          type="text"
          placeholder="Type your message..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleSend()}
          className="flex-1 rounded-lg border border-slate-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        <button
          onClick={handleSend}
          className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm transition"
        >
          Send
        </button>
      </div>
    </div>
  )
}

export default ChatComponent
