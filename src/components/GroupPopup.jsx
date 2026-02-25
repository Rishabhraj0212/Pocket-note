import { useRef, useState } from 'react'

const PALETTE = ['#B38BFA','#FF79F2','#43E6FC','#F19576','#0047FF','#6691FF']

export default function GroupPopup({ open, onClose, onCreate, existingNames }) {
  const [name, setName] = useState('')
  const [error, setError] = useState('')
  const [color, setColor] = useState(PALETTE[0])
  const overlayRef = useRef(null)
  const dialogRef = useRef(null)

  function onOverlayMouseDown(e) {
    if (!open) return
    const d = dialogRef.current
    if (d && !d.contains(e.target)) onClose()
  }

  function submit() {
    const n = name.trim()
    if (n.length === 0) {
      setError('Enter a name')
      return
    }
    const set = new Set((existingNames || []).map(s => s.trim().toLowerCase()))
    if (set.has(n.toLowerCase())) {
      setError('Duplicate group')
      return
    }
    onCreate(n, color)
  }

  if (!open) return null

  return (
    <div className="overlay" ref={overlayRef} onMouseDown={onOverlayMouseDown}>
      <div className="popup" ref={dialogRef}>
        <div className="popup-title">Create Group</div>
        <input
          className="input"
          placeholder="Enter group name"
          value={name}
          onChange={e => setName(e.target.value)}
          onKeyDown={e => {
            if (e.key === 'Enter') submit()
          }}
        />
        <div className="label">Choose colour</div>
        <div className="color-row">
          {PALETTE.map(c => (
            <button
              key={c}
              className={'color-swatch' + (color === c ? ' selected' : '')}
              style={{ background: c }}
              onClick={() => setColor(c)}
              aria-label={`Color ${c}`}
            />
          ))}
        </div>
        {error && <div className="error">{error}</div>}
        <div className="popup-actions">
          <button className="secondary" onClick={onClose}>Cancel</button>
          <button className="primary" onClick={submit}>Create</button>
        </div>
      </div>
    </div>
  )
}
