'use client'

import { useState, useRef, useEffect } from 'react'
import { Bot, X, Send, Sparkles, User, MessageSquare, RefreshCw, Zap } from 'lucide-react'

interface Message {
  id: string
  sender: 'user' | 'ai'
  text: string
  timestamp: string
}

interface AiChatbotProps {
  isOpen: boolean
  onClose: () => void
}

export default function AiChatbot({ isOpen, onClose }: AiChatbotProps) {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      sender: 'ai',
      text: "Hello! I am Angi's Portfolio AI Assistant powered by Gemini. Ask me anything about Angi Shah's SAP ABAP experience at Capgemini, full-stack projects (Atomic Electrical, Bloomerio, Diamond System), or technical stack!",
      timestamp: 'Just now'
    }
  ])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const chatEndRef = useRef<HTMLDivElement>(null)

  const quickPrompts = [
    "What SAP projects has Angi delivered at Capgemini?",
    "Explain the Bloomerio Learning Platform",
    "What is Angi's experience with Rust & React?",
    "How does Angi optimize SQL query runtime?"
  ]

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, loading])

  if (!isOpen) return null

  const handleSend = async (textToSend?: string) => {
    const query = textToSend || input
    if (!query.trim() || loading) return

    const userMsg: Message = {
      id: Date.now().toString(),
      sender: 'user',
      text: query,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }

    setMessages(prev => [...prev, userMsg])
    if (!textToSend) setInput('')
    setLoading(true)

    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt: query })
      })

      const data = await res.json()
      const aiMsg: Message = {
        id: (Date.now() + 1).toString(),
        sender: 'ai',
        text: data.answer || "I could not fetch an answer right now. Feel free to contact Angi directly!",
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      }
      setMessages(prev => [...prev, aiMsg])
    } catch (e) {
      setMessages(prev => [
        ...prev,
        {
          id: (Date.now() + 1).toString(),
          sender: 'ai',
          text: "Angi is an SAP ABAP Developer at Capgemini with experience in OO-ABAP, ALV Grid Reports, Smartforms, BAPIs, and full-stack web platforms using Rust, Next.js, and React.",
          timestamp: 'Just now'
        }
      ])
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="fixed bottom-6 right-6 z-50 w-full max-w-md bg-[#121212] border border-[#2B2B2B] rounded-2xl shadow-2xl overflow-hidden flex flex-col h-[560px] max-h-[85vh] animate-fade-in">
      
      {/* Header */}
      <div className="p-4 bg-[#161616] border-b border-[#222222] flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-[#C9A96E] to-[#9A7B3E] p-[1px] shadow-gold-subtle">
            <div className="w-full h-full bg-[#0B0B0B] rounded-[11px] flex items-center justify-center text-[#E5C158]">
              <Bot className="w-5 h-5" />
            </div>
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h3 className="font-serif text-sm font-semibold text-white">Gemini Portfolio Assistant</h3>
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            </div>
            <p className="text-[10px] text-gray-400 font-mono">Trained on Angi Shah's CV & Code</p>
          </div>
        </div>
        <button
          onClick={onClose}
          className="p-1.5 rounded-lg bg-[#222222] text-gray-400 hover:text-white transition-colors"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      {/* Messages Feed */}
      <div className="flex-1 p-4 overflow-y-auto space-y-4 custom-scrollbar bg-[#0B0B0B]">
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`flex gap-3 text-xs ${
              msg.sender === 'user' ? 'justify-end' : 'justify-start'
            }`}
          >
            {msg.sender === 'ai' && (
              <div className="w-7 h-7 rounded-lg bg-[#161616] border border-[#C9A96E]/30 flex items-center justify-center text-[#E5C158] shrink-0 mt-1">
                <Bot className="w-4 h-4" />
              </div>
            )}
            
            <div
              className={`p-3.5 rounded-2xl max-w-[82%] leading-relaxed ${
                msg.sender === 'user'
                  ? 'bg-[#C9A96E] text-[#0B0B0B] font-medium rounded-br-none shadow-gold-subtle'
                  : 'bg-[#161616] text-gray-200 border border-[#242424] rounded-bl-none'
              }`}
            >
              <p className="font-sans">{msg.text}</p>
              <span className={`block text-[9px] mt-1 text-right ${
                msg.sender === 'user' ? 'text-[#0B0B0B]/70' : 'text-gray-500 font-mono'
              }`}>
                {msg.timestamp}
              </span>
            </div>

            {msg.sender === 'user' && (
              <div className="w-7 h-7 rounded-lg bg-[#222222] text-gray-300 flex items-center justify-center shrink-0 mt-1">
                <User className="w-4 h-4" />
              </div>
            )}
          </div>
        ))}

        {loading && (
          <div className="flex gap-3 text-xs">
            <div className="w-7 h-7 rounded-lg bg-[#161616] border border-[#C9A96E]/30 flex items-center justify-center text-[#E5C158]">
              <Sparkles className="w-4 h-4 animate-spin" />
            </div>
            <div className="p-3.5 rounded-2xl bg-[#161616] text-gray-400 border border-[#242424] italic">
              Gemini is processing your query...
            </div>
          </div>
        )}

        <div ref={chatEndRef} />
      </div>

      {/* Suggestion Chips */}
      <div className="px-3 py-2 bg-[#121212] border-t border-[#1F1F1F] overflow-x-auto flex gap-1.5 custom-scrollbar">
        {quickPrompts.map((prompt, i) => (
          <button
            key={i}
            onClick={() => handleSend(prompt)}
            className="text-[11px] px-2.5 py-1 rounded-full bg-[#1A1A1A] text-gray-300 hover:text-[#E5C158] hover:border-[#C9A96E]/40 border border-[#282828] whitespace-nowrap transition-colors"
          >
            {prompt}
          </button>
        ))}
      </div>

      {/* Input Form */}
      <form
        onSubmit={(e) => {
          e.preventDefault()
          handleSend()
        }}
        className="p-3 bg-[#161616] border-t border-[#222222] flex items-center gap-2"
      >
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Ask AI about projects, skills, or resume..."
          className="flex-1 bg-[#0B0B0B] border border-[#2A2A2A] focus:border-[#C9A96E] rounded-xl px-3.5 py-2 text-xs text-white placeholder-gray-500 focus:outline-none font-sans"
        />
        <button
          type="submit"
          disabled={!input.trim() || loading}
          className="p-2 rounded-xl bg-[#C9A96E] text-[#0B0B0B] font-bold hover:bg-[#E5C158] disabled:opacity-40 transition-colors"
        >
          <Send className="w-4 h-4" />
        </button>
      </form>

    </div>
  )
}
