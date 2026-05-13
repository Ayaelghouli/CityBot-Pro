import { useReducer, useState, useEffect, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import { useUser } from '../context/useUser'
import { chatReducer, initialChatState } from '../reducers/chatReducer'
import mockData from '../data/citybot_mock_api.json'

function Chat() {
  const { name, language } = useUser()
  const navigate = useNavigate()
  const [state, dispatch] = useReducer(chatReducer, initialChatState)
  const [input, setInput] = useState('')
  const bottomRef = useRef(null)
  const t = mockData.i18n[language]

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [state.messages, state.isLoading])

  const findResponse = (text) => {
    const lower = text.toLowerCase()
    const matched = mockData.responses.find((r) =>
      r.triggers.some((trigger) => lower.includes(trigger))
    )
    if (matched) return matched.message
    return mockData.defaultResponses[
      Math.floor(Math.random() * mockData.defaultResponses.length)
    ]
  }

  const sendMessage = () => {
    if (!input.trim()) return
    const currentInput = input

    const userMsg = {
      id: Date.now(),
      sender: 'user',
      text: currentInput,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }

    dispatch({ type: 'ADD_MESSAGE', payload: userMsg })
    setInput('')
    dispatch({ type: 'SET_LOADING', payload: true })

    const delay = Math.floor(
      Math.random() * (mockData.simulationConfig.typingDelay.max - mockData.simulationConfig.typingDelay.min)
    ) + mockData.simulationConfig.typingDelay.min

    setTimeout(() => {
      const novaMsg = {
        id: Date.now() + 1,
        sender: 'nova',
        text: findResponse(currentInput),
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      }
      dispatch({ type: 'ADD_MESSAGE', payload: novaMsg })
      dispatch({ type: 'SET_LOADING', payload: false })
    }, delay)
  }

  return (
    <div className="chat-page">
      <div className="chat-header">
        <button className="header-btn" onClick={() => navigate('/')}>← Retour</button>
        <div className="chat-title">
          <h2>🤖 {mockData.bot.name}</h2>
          <span>{mockData.bot.city} • v{mockData.bot.version}</span>
        </div>
        <button className="header-btn danger" onClick={() => dispatch({ type: 'CLEAR_MESSAGES' })}>
          🗑️ Reset
        </button>
      </div>

      <div className="messages">
        {state.messages.length === 0 && (
          <div className="welcome">
            <h3>Bonjour {name} 👋</h3>
            <p>Je suis {mockData.bot.fullName}. Comment puis-je vous aider ?</p>
          </div>
        )}

        {state.messages.map((msg) => (
          <div key={msg.id} className={`bubble ${msg.sender}`}>
            <span className="sender">
              {msg.sender === 'user' ? `👤 ${name}` : `🤖 ${mockData.bot.name}`}
            </span>
            <p>{msg.text}</p>
            <span className="time">{msg.time}</span>
          </div>
        ))}

        {state.isLoading && (
          <div className="skeleton-wrapper">
            <div className="skeleton skeleton-line"></div>
            <div className="skeleton skeleton-line short"></div>
          </div>
        )}

        <div ref={bottomRef} />
      </div>

      <div className="chat-input">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && sendMessage()}
          placeholder={t.chat_placeholder}
        />
        <button onClick={sendMessage}>{t.send}</button>
      </div>
    </div>
  )
}

export default Chat