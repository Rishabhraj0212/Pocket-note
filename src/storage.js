const GROUPS_KEY = 'note_groups'
const NOTES_KEY = 'notes_by_group'

function readJson(key, fallback) {
  try {
    const raw = localStorage.getItem(key)
    return raw ? JSON.parse(raw) : fallback
  } catch {
    return fallback
  }
}

function writeJson(key, value) {
  localStorage.setItem(key, JSON.stringify(value))
}

export function loadGroups() {
  const groups = readJson(GROUPS_KEY, [])
  return Array.isArray(groups) ? groups : []
}

export function saveGroups(groups) {
  writeJson(GROUPS_KEY, groups)
}

export function loadNotesMap() {
  const map = readJson(NOTES_KEY, {})
  return map && typeof map === 'object' ? map : {}
}

export function saveNotesMap(map) {
  writeJson(NOTES_KEY, map)
}

export function getGroups() {
  return loadGroups()
}

export function setGroups(list) {
  saveGroups(list)
}

export function getNotesIndex() {
  return loadNotesMap()
}

export function setNotesIndex(idx) {
  saveNotesMap(idx)
}

export function generateId() {
  return Math.random().toString(36).slice(2) + Date.now().toString(36)
}

export function computeInitials(name) {
  const raw = (name || '').trim()
  if (!raw) return '--'
  const words = raw.split(/\s+/)
  const first = words[0] || ''
  const last = words[words.length - 1] || ''
  if (first.length === 0) return '--'
  if (words.length === 1) {
    const ch = first[0]
    return (ch + ch).toUpperCase()
  }
  return (first[0] + (last[0] || first[0])).toUpperCase()
}
