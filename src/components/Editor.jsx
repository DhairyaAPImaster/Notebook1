import React from 'react'

export default function Editor({ note, onChange, onDelete }) {
  return (
    <div className="editor">
      <div className="editor-header">
        <input
          type="text"
          value={note.title}
          onChange={(e) => onChange({ title: e.target.value })}
          className="editor-title"
          placeholder="Untitled"
        />
        <div className="editor-actions">
          <button onClick={onDelete} title="Delete">🗑️</button>
        </div>
      </div>
      <textarea
        value={note.content}
        onChange={(e) => onChange({ content: e.target.value })}
        className="editor-textarea"
        placeholder="Start typing..."
      />
    </div>
  )
}
