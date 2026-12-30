import { useEffect, useRef, useState } from 'react'
import Icon from './Icon.jsx'
import { site, whatsappLink } from '../data/site.js'
import { BOT, getBotReply } from '../data/chatbot.js'

// Renders the small subset of formatting used in replies: *bold* and newlines.
function RichText({ text }) {
  return text.split('\n').map((line, i) => (
    <span key={i} className="cbot-line">
      {line.split(/(\*[^*]+\*)/g).map((part, j) =>
        /^\*.+\*$/.test(part) ? <strong key={j}>{part.slice(1, -1)}</strong> : part,
      )}
    </span>
  ))
}

export default function ChatBot() {
  const [open, setOpen] = useState(false)
  const [messages, setMessages] = useState([{ id: 0, from: 'bot', text: BOT.greeting }])
  const [input, setInput] = useState('')
  const [typing, setTyping] = useState(false)
  const [suggestions, setSuggestions] = useState(BOT.quickReplies)

  const bodyRef = useRef(null)
  const inputRef = useRef(null)
  const fabRef = useRef(null)

  useEffect(() => {
    const el = bodyRef.current
    if (open && el) el.scrollTop = el.scrollHeight
  }, [messages, typing, open])

  // The visitor asked for the chat, so put the cursor where they'll type.
  useEffect(() => {
    if (open) inputRef.current?.focus()
  }, [open])

  const close = () => {
    setOpen(false)
    fabRef.current?.focus()
  }

  const add = (from, text) => setMessages((m) => [...m, { id: m.length, from, text }])

  const send = async (raw) => {
    const text = raw.trim()
    if (!text || typing) return
    setInput('')
    setSuggestions([])
    add('user', text)
    setTyping(true)
    const reply = await getBotReply(text, messages)
    setTyping(false)
    add('bot', reply.text)
    setSuggestions(reply.suggestions)
  }

  return (
    <div className="cbot" onKeyDown={(e) => e.key === 'Escape' && open && close()}>
      {/* On phones this is a bar with call, WhatsApp and chat. On larger
          screens only the chat button shows. */}
      <div className="dock">
        <a className="dock__link" href={site.phoneHref}><Icon name="phone" size={22} /> Call</a>
        <a className="dock__link" href={whatsappLink('Hello JainAssure, I’d like some advice about insurance.')} target="_blank" rel="noreferrer">
          <Icon name="whatsapp" size={22} /> WhatsApp
        </a>
        <button
          ref={fabRef}
          type="button"
          className="cbot-fab"
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? 'Close chat' : 'Open chat'}
          aria-expanded={open}
          aria-controls="chat-panel"
        >
          <Icon name={open ? 'close' : 'chat'} size={28} />
          <span className="cbot-fab__text" aria-hidden="true">Chat</span>
        </button>
      </div>

      <section id="chat-panel" className={`cbot-panel ${open ? 'is-open' : ''}`} aria-label="Chat" inert={!open}>
        <header className="cbot-head">
          <div>
            <strong>{BOT.name}</strong>
            <span>{BOT.role}</span>
          </div>
          <button type="button" onClick={close} aria-label="Close chat"><Icon name="close" size={22} /></button>
        </header>

        <div className="cbot-body" ref={bodyRef} role="log" aria-live="polite">
          {messages.map((m) => (
            <div key={m.id} className={`cbot-bubble cbot-bubble--${m.from}`}><RichText text={m.text} /></div>
          ))}
          {typing && <div className="cbot-bubble cbot-bubble--bot">Typing…</div>}
        </div>

        {suggestions.length > 0 && !typing && (
          <div className="cbot-chips">
            {suggestions.map((s) => (
              <button key={s} type="button" onClick={() => send(s)}>{s}</button>
            ))}
          </div>
        )}

        <form className="cbot-input" onSubmit={(e) => { e.preventDefault(); send(input) }}>
          <input
            ref={inputRef}
            type="text"
            name="chat-message"
            autoComplete="off"
            aria-label="Your question"
            placeholder="Ask about a cover or a claim…"
            value={input}
            onChange={(e) => setInput(e.target.value)}
          />
          <button type="submit" aria-label="Send question"><Icon name="send" size={20} /></button>
        </form>
        <p className="cbot-foot">{BOT.disclaimer}</p>
      </section>
    </div>
  )
}
