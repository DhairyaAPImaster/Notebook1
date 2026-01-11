import React from 'react'

export default function Preview({ content, notes, onNoteSelect, currentId, fullWidth = false }) {
  const renderMarkdown = (text) => {
    let html = text
      .split('\n')
      .map(line => {
        if (line.startsWith('#####')) return `<h5>${line.replace('#####', '').trim()}</h5>`
        if (line.startsWith('####')) return `<h4>${line.replace('####', '').trim()}</h4>`
        if (line.startsWith('###')) return `<h3>${line.replace('###', '').trim()}</h3>`
        if (line.startsWith('##')) return `<h2>${line.replace('##', '').trim()}</h2>`
        if (line.startsWith('#')) return `<h1>${line.replace('#', '').trim()}</h1>`
        if (line.startsWith('- ') || line.startsWith('* ')) return `<li>${line.replace(/^[-*]\s/, '')}</li>`
        return line ? `<p>${line}</p>` : ''
      })
      .join('')

    html = html.replace(/\[\[([^\]]+)\]\]/g, (match, title) => {
      const linked = notes.find(n => n.title.toLowerCase() === title.toLowerCase())
      if (linked) {
        return `<a onclick="window.__app?.selectNote('${linked.id}')" style="color: #4da6ff; cursor: pointer; text-decoration: none;">${title}</a>`
      }
      return `<a style="color: #666; cursor: not-allowed;">${title}</a>`
    })

    return html
  }

  const backlinks = notes.filter(n => 
    n.id !== currentId && n.content.includes(`[[${notes.find(note => note.id === currentId)?.title}]]`)
  )

  return (
    <div className={`preview ${fullWidth ? 'preview-full' : ''}`}>
      <div className="preview-content" dangerouslySetInnerHTML={{ __html: renderMarkdown(content) }} />
      {backlinks.length > 0 && (
        <div className="backlinks">
          <h3>Backlinks</h3>
          {backlinks.map(n => (
            <div 
              key={n.id}
              className="backlink-item"
              onClick={() => onNoteSelect(n.id)}
            >
              {n.title}
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
