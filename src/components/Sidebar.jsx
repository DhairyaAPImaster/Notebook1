import React, { useState } from 'react'

export default function Sidebar({ 
  notes, 
  currentId, 
  onSelect, 
  onCreate, 
  onDelete, 
  onRename,
  onToggleTheme,
  onViewChange,
  expandedFolders,
  onToggleFolder,
  theme
}) {
  const [search, setSearch] = useState('')
  const [menuOpen, setMenuOpen] = useState(null)

  const folders = [...new Set(notes.map(n => n.folder))]
  const filtered = notes.filter(n => n.title.toLowerCase().includes(search.toLowerCase()))

  const notesByFolder = {}
  folders.forEach(f => {
    notesByFolder[f] = filtered.filter(n => n.folder === f)
  })

  const getFolderIcon = (folder) => {
    const icons = {
      'General': '📝',
      'Daily': '📅',
      'Imported': '📂',
      'Projects': '📊',
      'Archive': '📦'
    }
    return icons[folder] || '📁'
  }

  return (
    <div className="sidebar">
      <div className="sidebar-header">
        <h1>📚 Notes</h1>
        <div className="sidebar-actions">
          <button onClick={onCreate} title="New Note">➕</button>
          <button onClick={onToggleTheme} title="Toggle Theme">{theme === 'dark' ? '☀️' : '🌙'}</button>
        </div>
      </div>

      <div className="search-box">
        <input
          type="text"
          placeholder="Search notes..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <div className="sidebar-content">
        {folders.map(folder => (
          <div key={folder} className="folder-group">
            <div 
              className="folder-header"
              onClick={() => onToggleFolder(folder)}
            >
              <span className="folder-toggle">
                {expandedFolders.has(folder) ? '▼' : '▶'}
              </span>
              <span>{getFolderIcon(folder)}</span>
              <span>{folder}</span>
              <span className="folder-count">{notesByFolder[folder].length}</span>
            </div>

            {expandedFolders.has(folder) && (
              <div className="folder-items">
                {notesByFolder[folder].map(note => (
                  <div
                    key={note.id}
                    className={`note-item ${note.id === currentId ? 'active' : ''}`}
                    onClick={() => onSelect(note.id)}
                    onContextMenu={(e) => {
                      e.preventDefault()
                      setMenuOpen(menuOpen === note.id ? null : note.id)
                    }}
                  >
                    <span className="note-icon">📄</span>
                    <span className="note-title" title={note.title}>{note.title}</span>
                    <button
                      className="note-menu"
                      onClick={(e) => {
                        e.stopPropagation()
                        setMenuOpen(menuOpen === note.id ? null : note.id)
                      }}
                    >
                      ⋯
                    </button>

                    {menuOpen === note.id && (
                      <div className="note-context-menu">
                        <button onClick={() => { onRename(note.id); setMenuOpen(null); }}>
                          ✏️ Rename
                        </button>
                        <button onClick={() => { onDelete(note.id); setMenuOpen(null); }}>
                          🗑️ Delete
                        </button>
                      </div>
                    )}
                  </div>
                ))}
                {notesByFolder[folder].length === 0 && (
                  <div style={{ padding: '12px', fontSize: '12px', color: 'var(--text-tertiary)', textAlign: 'center' }}>
                    No notes
                  </div>
                )}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}
