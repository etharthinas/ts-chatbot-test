'use client'

import { useState } from 'react'
import { useChat, type UIMessage } from '@ai-sdk/react'

export default function Page() {
  const { messages, sendMessage } = useChat()
  const [input, setInput] = useState('')

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!input.trim()) return
    sendMessage({ text: input })
    setInput('')
  }

  return (
    <div>
      <div>
        {messages.map((message: UIMessage) => (
          <div key={message.id}>
            <strong>{message.role === 'user' ? 'You' : 'Bot'}:</strong>
            <span>
              {message.parts
                .filter(p => p.type === 'text')
                .map((p, i) => <span key={i}>{(p as { type: 'text'; text: string }).text}</span>)}
            </span>
          </div>
        ))}
      </div>

      <form onSubmit={handleSubmit}>
        <input
          value={input}
          onChange={e => setInput(e.target.value)}
          placeholder="Say something..."
        />
        <button type="submit">Send</button>
      </form>
    </div>
  )
}
