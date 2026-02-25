import { useEffect, useMemo, useState } from 'react'
import './index.css'
import { computeInitials, generateId, getGroups, getNotesIndex, setGroups as persistGroups, setNotesIndex as persistNotes } from './storage'
import GroupList from './components/GroupList'
import GroupPopup from './components/GroupPopup'
import NotesPanel from './components/NotesPanel'

export default function App() {
  const [groups, setGroups] = useState(() => getGroups())
  const [notesIndex, setNotesIndex] = useState(() => getNotesIndex())
  const [activeGroupId, setActiveGroupId] = useState(null)
  const [openPopup, setOpenPopup] = useState(false)
  const [mobileMode, setMobileMode] = useState(() => window.innerWidth <= 900)
  const [mobileView, setMobileView] = useState('list')

  useEffect(() => {
    persistGroups(groups)
  }, [groups])

  useEffect(() => {
    persistNotes(notesIndex)
  }, [notesIndex])

  useEffect(() => {
    function onResize() {
      const isMobile = window.innerWidth <= 900
      setMobileMode(isMobile)
      if (!isMobile) {
        setMobileView('list')
      }
    }

    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [])

  const activeGroup = useMemo(() => groups.find(g => g.id === activeGroupId) || null, [groups, activeGroupId])
  const activeNotes = useMemo(() => notesIndex[activeGroupId] || [], [notesIndex, activeGroupId])

  function addGroup(name, color) {
    const id = generateId()
    const g = { id, name, initials: computeInitials(name), color }
    const list = [...groups, g]
    setGroups(list)
    setOpenPopup(false)
  }

  function addNote(content) {
    if (!activeGroup) return
    const now = Date.now()
    const n = { id: generateId(), content, createdAt: now, updatedAt: now }
    const list = [...(notesIndex[activeGroupId] || []), n]
    const next = { ...notesIndex, [activeGroupId]: list }
    setNotesIndex(next)
  }

  function onSelectGroup(id) {
    setActiveGroupId(id)
    if (mobileMode) {
      setMobileView('notes')
    }
  }

  return (
    <div className="app">
      <div className={'sidebar-pane' + (mobileMode && mobileView === 'notes' ? ' mobile-hidden' : '')}>
        <GroupList
          groups={groups}
          selectedGroupId={activeGroupId}
          onSelect={onSelectGroup}
        />
      </div>
      <div className={'notes-pane' + (mobileMode && mobileView === 'list' ? ' mobile-hidden' : '')}>
        <NotesPanel
          key={activeGroupId || 'none'}
          group={activeGroup}
          notes={activeNotes}
          onAddNote={addNote}
          showBack={mobileMode}
          onBack={() => setMobileView('list')}
        />
      </div>
      <button
        className={'fab' + (mobileMode && mobileView === 'notes' ? ' mobile-hidden' : '')}
        onClick={() => setOpenPopup(true)}
        aria-label="Add group"
      >
        +
      </button>
      <GroupPopup
        key={openPopup ? 'open' : 'closed'}
        open={openPopup}
        onClose={() => setOpenPopup(false)}
        onCreate={addGroup}
        existingNames={groups.map(g => g.name)}
      />
    </div>
  )
}
