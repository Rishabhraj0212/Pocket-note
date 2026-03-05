import { useEffect, useMemo, useRef, useState } from 'react'
import { computeInitials } from '../storage'
import emptyArt from '../assets/image-removebg-preview 1.png'
import lockIcon from '../assets/Vector (1).png';

export default function NotesPanel({ group, notes, onAddNote, showBack, onBack }) {
  const [text, setText] = useState('')
  const listRef = useRef(null)
  const DT_FMT = {
    date: new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'short', year: 'numeric' }),
    time: new Intl.DateTimeFormat('en', { hour: 'numeric', minute: '2-digit', hour12: true })
  }

  useEffect(() => {
    const el = listRef.current
    if (el) el.scrollTop = el.scrollHeight
  }, [notes])

  const canSend = useMemo(() => text.trim().length > 0, [text])

  function send() {
    if (!canSend) return
    const content = text.trim()
    onAddNote(content)
    setText('')
  }

  function formatDateTime(ts) {
    const d = new Date(ts)
    return `${DT_FMT.date.format(d)} • ${DT_FMT.time.format(d)}`
  }

  if (!group) {
    return (
      <div className="notes notes-empty">
        <div className="empty-state">
          <img className="empty-art" src={emptyArt} alt="Pocket Notes illustration" />
          <h1 className="empty-title">Pocket Notes</h1>
          <p className="empty-subtitle">
            Send and receive messages without keeping your phone online.
            <br />
            Use Pocket Notes on up to 4 linked devices and 1 mobile phone.
          </p>
        </div>
          <div className="empty-lock">
<img
  src={lockIcon}
  alt="Lock icon"
  className="lock-icon"
  width={20}
  height={20}
  style={{ verticalAlign: 'middle', marginRight: '6px' }}
/>
            <span>end-to-end encrypted</span>
          </div>
      </div>
    )
  }

  return (
    <div className="notes">
      <div className="notes-header">
        {showBack ? (
          <button className="back-btn" onClick={onBack} aria-label="Back to groups">
            {'<'}
          </button>
        ) : null}
        <div className="header-chip">
          <div className="avatar small" style={{ background: group.color || '#4a6cf7' }}>
            {computeInitials(group.name)}
          </div>
          <div className="notes-title">{group.name}</div>
        </div>
      </div>
      <div className="notes-list" ref={listRef}>
        {(notes || []).map(n => (
          <div key={n.id} className="note">
            <div className="note-body">{n.content}</div>
            <div className="note-footer">{formatDateTime(n.createdAt)}</div>
          </div>
        ))}
        {!notes || notes.length === 0 ? <div className="empty">No notes</div> : null}
      </div>
      <div className="input-row">
        <textarea
          className="input text"
          placeholder="Enter your text here..."
          value={text}
          rows={4}
          onChange={e => setText(e.target.value)}
          onKeyDown={e => {
            if (e.key === 'Enter' && !e.shiftKey) {
              e.preventDefault()
              send()
            }
          }}
        />
        <button
          className={'send' + (canSend ? ' active' : '')}
          onClick={send}
          aria-label="Send"
        >
         <svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor">
    <path d="M2 21L23 12L2 3V10L17 12L2 14V21Z" />
  </svg>
        </button>
      </div>
    </div>
  )
}
