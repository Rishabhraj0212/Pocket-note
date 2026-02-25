import { useEffect, useMemo, useState } from 'react'
import './index.css'
import { computeInitials, generateId, loadGroups, loadNotesMap, saveGroups, saveNotesMap } from './storage'
import GroupList from './components/GroupList'
import GroupPopup from './components/GroupPopup'
import NotesPanel from './components/NotesPanel'

export default function App() {
  const [groups, setGroups] = useState(() => loadGroups())
  const [notesMap, setNotesMap] = useState(() => loadNotesMap())
  const [selectedId, setSelectedId] = useState(null)
  const [openPopup, setOpenPopup] = useState(false)
  const [mobileMode, setMobileMode] = useState(() => window.innerWidth <= 900)
  const [mobileView, setMobileView] = useState('list')

  useEffect(() => {
    saveGroups(groups)
  }, [groups])

  useEffect(() => {
    saveNotesMap(notesMap)
  }, [notesMap])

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

  const selectedGroup = useMemo(() => groups.find(g => g.id === selectedId) || null, [groups, selectedId])
  const selectedNotes = useMemo(() => notesMap[selectedId] || [], [notesMap, selectedId])

  function addGroup(name, color) {
    const id = generateId()
    const g = { id, name, initials: computeInitials(name), color }
    const list = [...groups, g]
    setGroups(list)
    setOpenPopup(false)
  }

  function addNote(content) {
    if (!selectedGroup) return
    const now = Date.now()
    const n = { id: generateId(), content, createdAt: now, updatedAt: now }
    const list = [...(notesMap[selectedId] || []), n]
    const next = { ...notesMap, [selectedId]: list }
    setNotesMap(next)
  }

  function onSelectGroup(id) {
    setSelectedId(id)
    if (mobileMode) {
      setMobileView('notes')
    }
  }

  return (
    <div className="app">
      <div className={'sidebar-pane' + (mobileMode && mobileView === 'notes' ? ' mobile-hidden' : '')}>
        <GroupList
          groups={groups}
          selectedGroupId={selectedId}
          onSelect={onSelectGroup}
        />
      </div>
      <div className={'notes-pane' + (mobileMode && mobileView === 'list' ? ' mobile-hidden' : '')}>
        <NotesPanel
          key={selectedId || 'none'}
          group={selectedGroup}
          notes={selectedNotes}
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
