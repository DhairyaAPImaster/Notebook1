import React, { useEffect, useRef } from 'react'
import { Network } from 'vis-network'
import { DataSet } from 'vis-data'

export default function Graph({ notes, onNoteSelect }) {
  const container = useRef(null)
  const network = useRef(null)

  useEffect(() => {
    if (!container.current) return

    const nodes = new DataSet(notes.map(n => ({
      id: n.id,
      label: n.title,
      title: n.title,
      size: 25,
      color: '#2196f3'
    })))

    const edges = new DataSet([])
    const regex = /\[\[([^\]]+)\]\]/g
    
    notes.forEach(n => {
      let match
      while ((match = regex.exec(n.content)) !== null) {
        const linked = notes.find(ln => ln.title.toLowerCase() === match[1].toLowerCase())
        if (linked) {
          edges.add({ from: n.id, to: linked.id, arrows: 'to' })
        }
      }
    })

    const data = { nodes, edges }
    const options = {
      physics: { enabled: true, stabilization: { iterations: 200 } },
      nodes: {
        font: { size: 14 },
        borderWidth: 2
      },
      interaction: { navigationButtons: true, keyboard: true }
    }

    network.current = new Network(container.current, data, options)
    network.current.on('click', (params) => {
      if (params.nodes.length > 0) {
        onNoteSelect(params.nodes[0])
      }
    })

    return () => {
      network.current?.destroy()
    }
  }, [notes, onNoteSelect])

  return <div ref={container} className="graph-canvas" />
}
