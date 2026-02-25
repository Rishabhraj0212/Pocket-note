import { useMemo } from 'react'
import { computeInitials } from '../storage'

export default function GroupList({ groups, selectedGroupId, onSelect }) {
  const items = useMemo(() => groups || [], [groups])
  return (
    <div className="sidebar">
      <div className="sidebar-header">
        <div className="title">Pocket Notes</div>
      </div>
      <div className="group-list">
        {items.map(g => (
          <button
            key={g.id}
            className={'group-item' + (g.id === selectedGroupId ? ' selected' : '')}
            onClick={() => onSelect(g.id)}
          >
            <div className="avatar" style={{ background: g.color || '#4a6cf7' }}>
              {computeInitials(g.name)}
            </div>
            <div className="group-name">{g.name}</div>
          </button>
        ))}
      </div>
    </div>
  )
}
