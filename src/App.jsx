import React, { useState, useEffect, useRef } from 'react'
import './App.css'
import Sidebar from './components/Sidebar'
import Editor from './components/Editor'
import Preview from './components/Preview'
import Graph from './components/Graph'

export default function App() {
  const [notes, setNotes] = useState([])
  const [currentId, setCurrentId] = useState(null)
  const [view, setView] = useState('editor')
  const [theme, setTheme] = useState('dark')
  const [expandedFolders, setExpandedFolders] = useState(new Set(['General']))
  const [editorMode, setEditorMode] = useState('split')
  const fileInputRef = useRef(null)

  useEffect(() => {
    const saved = localStorage.getItem('notes')
    const savedTheme = localStorage.getItem('theme') || 'dark'
    if (saved) setNotes(JSON.parse(saved))
    setTheme(savedTheme)
    document.documentElement.setAttribute('data-theme', savedTheme)
  }, [])

  useEffect(() => {
    localStorage.setItem('notes', JSON.stringify(notes))
  }, [notes])

  const currentNote = notes.find(n => n.id === currentId)

  const saveNote = (updates) => {
    setNotes(notes.map(n => 
      n.id === currentId ? { ...n, ...updates, modified: new Date().toISOString() } : n
    ))
  }

  const createNote = () => {
    const defaultTitle = `Note ${notes.length + 1}`
    const note = {
      id: Date.now().toString(),
      title: defaultTitle,
      content: '',
      folder: 'General',
      created: new Date().toISOString(),
      modified: new Date().toISOString()
    }
    setNotes([note, ...notes])
    setCurrentId(note.id)
    setExpandedFolders(new Set([...expandedFolders, 'General']))
  }

  const deleteNote = (id) => {
    if (notes.length === 1) {
      alert('You must have at least one note')
      return
    }
    if (confirm('Delete this note?')) {
      const filtered = notes.filter(n => n.id !== id)
      setNotes(filtered)
      if (currentId === id) setCurrentId(filtered[0].id)
    }
  }

  const renameNote = (id) => {
    const note = notes.find(n => n.id === id)
    if (!note) return
    
    const newName = prompt('Rename:', note.title)
    if (newName) {
      saveNote({ title: newName })
    }
  }

  const toggleTheme = () => {
    const newTheme = theme === 'dark' ? 'light' : 'dark'
    setTheme(newTheme)
    localStorage.setItem('theme', newTheme)
    document.documentElement.setAttribute('data-theme', newTheme)
  }

  const toggleFolder = (folder) => {
    const newExpanded = new Set(expandedFolders)
    if (newExpanded.has(folder)) {
      newExpanded.delete(folder)
    } else {
      newExpanded.add(folder)
    }
    setExpandedFolders(newExpanded)
  }

  const loadDemo = async () => {
    if (!confirm('Load demo data? This will replace your current notes.')) return
    try {
      const res = await fetch('/demo-notes.json')
      const data = await res.json()
      setNotes(data)
      localStorage.setItem('notes', JSON.stringify(data))
      setCurrentId(data[0]?.id || null)
      setExpandedFolders(new Set(data.map(n => n.folder)))
    } catch (e) {
      console.error(e)
      alert('Failed to load demo data')
    }
  }

  const handleFileImport = (e) => {
    const file = e.target.files?.[0]
    if (!file) return
    const reader = new FileReader()
    reader.onload = () => {
      const title = file.name.replace(/\.[^/.]+$/, '')
      const note = {
        id: Date.now().toString(),
        title,
        content: reader.result,
        folder: 'Imported',
        created: new Date().toISOString(),
        modified: new Date().toISOString()
      }
      setNotes(prev => [note, ...prev])
      setCurrentId(note.id)
      setExpandedFolders(new Set([...expandedFolders, 'Imported']))
      e.target.value = ''
    }
    reader.readAsText(file)
  }

  const importMd = () => {
    fileInputRef.current?.click()
  }

  return (
    <div className="app">
      <Sidebar 
        notes={notes}
        currentId={currentId}
        onSelect={setCurrentId}
        onCreate={createNote}
        onDelete={deleteNote}
        onRename={renameNote}
        onToggleTheme={toggleTheme}
        onViewChange={setView}
        expandedFolders={expandedFolders}
        onToggleFolder={toggleFolder}
        theme={theme}
      />

      <div className="main-content">
        <div className="toolbar">
          <div className="view-tabs">
            <button 
              className={`tab ${view === 'editor' ? 'active' : ''}`}
              onClick={() => { setView('editor'); setEditorMode('split') }}
            >
              📝 Editor
            </button>
            <button 
              className={`tab ${view === 'graph' ? 'active' : ''}`}
              onClick={() => setView('graph')}
            >
              🔗 Graph
            </button>
          </div>
          <div className="toolbar-right">
            <button className="toolbar-btn" onClick={createNote}>➕ New</button>
            <button className="toolbar-btn" onClick={importMd}>📥 Import .md</button>
            <button className="toolbar-btn" onClick={() => { setView('editor'); setEditorMode('code') }}>⌨️ Code</button>
            <button className="toolbar-btn" onClick={() => { setView('editor'); setEditorMode('preview') }}>👁️ Preview</button>
            <button className="toolbar-btn" onClick={loadDemo}>🧪 Demo</button>
            <button className="toolbar-btn" onClick={toggleTheme}>{theme === 'dark' ? '☀️' : '🌙'}</button>
            <input ref={fileInputRef} type="file" accept=".md,.txt" style={{ display: 'none' }} onChange={handleFileImport} />
          </div>
        </div>

        {currentNote ? (
          <>
            {view === 'editor' && (
              <div className="editor-container">
                {(editorMode === 'split' || editorMode === 'code') && (
                  <Editor 
                    note={currentNote}
                    onChange={saveNote}
                    onDelete={() => deleteNote(currentId)}
                  />
                )}
                {(editorMode === 'split' || editorMode === 'preview') && (
                  <Preview 
                    content={currentNote.content}
                    notes={notes}
                    onNoteSelect={setCurrentId}
                    currentId={currentId}
                    fullWidth={editorMode === 'preview'}
                  />
                )}
              </div>
            )}
            {view === 'graph' && (
              <Graph notes={notes} onNoteSelect={setCurrentId} />
            )}
          </>
        ) : (
          <div className="empty">Create or select a note to start</div>
        )}
      </div>
    </div>
  )
}
