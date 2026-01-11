# Notes App

A modern, Obsidian-like note-taking app built with React and Vite.

## Features

- 📝 Markdown-based notes with live preview
- 🔗 Bidirectional linking with [[Link]] syntax
- 🔄 Backlinks showing all connected notes
- 📊 Interactive graph visualization
- 📁 Folder organization
- 🔍 Full-text search
- 🌙 Dark/Light theme
- 💾 Local storage persistence
- ⌨️ Rename and delete notes

## Installation

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
npm run preview
```

## Usage

1. Click **➕** to create a new note
2. Type your note name
3. Write in markdown
4. Use `[[Note Name]]` to link between notes
5. View the graph tab to see all connections
6. Use the **🌙** button to toggle dark/light mode

## Folder Structure

```
src/
├── App.jsx              - Main app component
├── App.css              - Styles
├── main.jsx             - Entry point
├── index.css            - Global styles
└── components/
    ├── Sidebar.jsx      - Note list sidebar
    ├── Editor.jsx       - Note editor
    ├── Preview.jsx      - Markdown preview
    └── Graph.jsx        - Knowledge graph
```
