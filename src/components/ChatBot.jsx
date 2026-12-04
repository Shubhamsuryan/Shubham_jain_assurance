import { useState, useRef, useEffect, useCallback } from 'react'
import Icon from './Icon.jsx'
import { BOT, getBotReply } from '../data/chatbot.js'

// Render a tiny subset of "markdown" used in bot replies:
//   *bold*  and  newlines. Keeps replies readable without a heavy dep.
function RichText({ text }) {
  const lines = text.split('\n')
  return lines.map((line, i) => (
    <span key={i}>
      {line.split(/(\*[^*]+\*)/g).map((part, j) =>
        part.startsWith('*') && part.endsWith('*') ? (
          <strong key={j}>{part.slice(1, -1)}</strong>
        ) : (
          <span key={j}>{part}</span>
        ),
      )}
      {i < lines.length - 1 && <br />}
    </span>
  ))
}

const now = () =>
  new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })

let idSeq = 0
const uid = () => `m${++idSeq}`

export default function ChatBot() {
  const [open, setOpen] = useState(false)
  const [messages, setMessages] = useState([])
  const [input, setInput] = useState('')
  const [typing, setTyping] = useState(false)
  const [suggestions, setSuggestions] = useState(BOT.quickReplies)
  const [unread, setUnread] = useState(true)
  const [booted, setBooted] = useState(false)

  const scrollRef = useRef(null)
  const inputRef = useRef(null)

  // Auto-scroll to newest message / typing indicator.
  useEffect(() => {
    const el = scrollRef.current
    if (el) el.scrollTo({ top: el.scrollHeight, behavior: 'smooth' })
  }, [messages, typing, open])

  // Focus the composer shortly after the open animation starts.
  useEffect(() => {
    if (!open) return
    const t = setTimeout(() => inputRef.current?.focus(), 350)
    return () => clearTimeout(t)
  }, [open])

  // Toggle the panel. The first open seeds the greeting (with a brief
  // "typing" delay) and clears the unread badge — done here, in the event
  // handler, rather than in an effect.
  const togglePanel = useCallback(() => {
    setOpen((wasOpen) => {
      const nextOpen = !wasOpen
      if (nextOpen) {
        setUnread(false)
        if (!booted) {
          setBooted(true)
          setTyping(true)
          setTimeout(() => {
            setTyping(false)
            setMessages([
              { id: uid(), from: 'bot', text: BOT.greeting, time: now() },
            ])
          }, 700)
        }
      }
      return nextOpen
    })
  }, [booted])

  const send = useCallback(
    async (raw) => {
      const text = (raw ?? input).trim()
      if (!text || typing) return

      setInput('')
      setSuggestions([])
      setMessages((m) => [
        ...m,
        { id: uid(), from: 'user', text, time: now() },
      ])
      setTyping(true)

      // 🔌 Swap getBotReply for the real API — the UI stays the same.
      const reply = await getBotReply(text, messages)

      setTyping(false)
      setMessages((m) => [
        ...m,
        { id: uid(), from: 'bot', text: reply.text, time: now() },
      ])
      setSuggestions(reply.suggestions || [])
    },
    [input, typing, messages],
  )

  const onKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      send()
    }
  }

  return (
    <>
      {/* Launcher ------------------------------------------------------- */}
      <button
        className={`cbot-fab ${open ? 'is-open' : ''}`}
        onClick={togglePanel}
        aria-label={open ? 'Close chat' : 'Open chat'}
        aria-expanded={open}
      >
        <span className="cbot-fab__icon cbot-fab__icon--chat">
          <Icon name="robot" size={28} />
        </span>
        <span className="cbot-fab__icon cbot-fab__icon--close">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none"
            stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            <path d="M6 6l12 12M18 6 6 18" />
          </svg>
        </span>
        {unread && !open && <span className="cbot-fab__badge">1</span>}
      </button>

      {/* Panel ---------------------------------------------------------- */}
      <div
        className={`cbot-panel ${open ? 'is-open' : ''}`}
        role="dialog"
        aria-label={`${BOT.role} chat`}
        aria-hidden={!open}
      >
        {/* Header */}
        <header className="cbot-head">
          <div className="cbot-head__avatar">
            <Icon name="headset" size={22} />
            <span className="cbot-head__status" />
          </div>
          <div className="cbot-head__meta">
            <strong>{BOT.name}</strong>
            <span>{BOT.role} · <em>Online</em></span>
          </div>
          <button
            className="cbot-head__close"
            onClick={() => setOpen(false)}
            aria-label="Minimise chat"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none"
              stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              <path d="M5 13h14" />
            </svg>
          </button>
        </header>

        {/* Messages */}
        <div className="cbot-body" ref={scrollRef}>
          {messages.map((m) => (
            <div key={m.id} className={`cbot-row cbot-row--${m.from}`}>
              {m.from === 'bot' && (
                <span className="cbot-row__avatar">
                  <Icon name="headset" size={15} />
                </span>
              )}
              <div className="cbot-bubble">
                <RichText text={m.text} />
                <time className="cbot-bubble__time">{m.time}</time>
              </div>
            </div>
          ))}

          {typing && (
            <div className="cbot-row cbot-row--bot">
              <span className="cbot-row__avatar">
                <Icon name="headset" size={15} />
              </span>
              <div className="cbot-bubble cbot-bubble--typing" aria-label="Assistant is typing">
                <span /><span /><span />
              </div>
            </div>
          )}
        </div>

        {/* Quick replies */}
        {suggestions.length > 0 && !typing && (
          <div className="cbot-chips">
            {suggestions.map((s) => (
              <button key={s} className="cbot-chip" onClick={() => send(s)}>
                {s}
              </button>
            ))}
          </div>
        )}

        {/* Composer */}
        <div className="cbot-input">
          <input
            ref={inputRef}
            type="text"
            value={input}
            placeholder="Type your message…"
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={onKeyDown}
            aria-label="Message"
          />
          <button
            className="cbot-send"
            onClick={() => send()}
            disabled={!input.trim() || typing}
            aria-label="Send message"
          >
            <Icon name="send" size={19} />
          </button>
        </div>
        <p className="cbot-foot">{BOT.disclaimer}</p>
      </div>
    </>
  )
}
