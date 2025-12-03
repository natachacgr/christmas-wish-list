"use client"

import { useState, useEffect } from "react"
import { Plus, X } from "lucide-react"

export default function Notes() {
  const [notes, setNotes] = useState<string[]>([])
  const [newNote, setNewNote] = useState("")
  const [isOpen, setIsOpen] = useState(false)

  useEffect(() => {
    // Load notes from localStorage on mount
    const savedNotes = localStorage.getItem("wishlistNotes")
    if (savedNotes) {
      setNotes(JSON.parse(savedNotes))
    }
  }, [])

  const saveNotes = (updatedNotes: string[]) => {
    setNotes(updatedNotes)
    localStorage.setItem("wishlistNotes", JSON.stringify(updatedNotes))
  }

  const addNote = () => {
    if (newNote.trim()) {
      const updatedNotes = [...notes, newNote]
      saveNotes(updatedNotes)
      setNewNote("")
    }
  }

  const deleteNote = (index: number) => {
    const updatedNotes = notes.filter((_, i) => i !== index)
    saveNotes(updatedNotes)
  }

  return (
    <div id="notes-widget" className="fixed bottom-6 left-6 z-50">
      {isOpen ? (
        <div className="bg-white rounded-lg shadow-lg p-4 w-64 max-h-96 flex flex-col">
          <div className="flex justify-between items-center mb-4">
            <h3 className="font-bold text-gray-800">Meus Recados</h3>
            <button
              onClick={() => setIsOpen(false)}
              className="text-gray-500 hover:text-gray-700"
              aria-label="Close notes"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="flex gap-2 mb-4">
            <input
              type="text"
              value={newNote}
              onChange={(e) => setNewNote(e.target.value)}
              onKeyPress={(e) => e.key === "Enter" && addNote()}
              placeholder="Adicione um recado..."
              className="flex-1 px-2 py-1 border border-gray-300 rounded text-sm"
              id="note-input"
            />
            <button
              onClick={addNote}
              className="bg-red-600 text-white px-2 py-1 rounded hover:bg-red-700 transition-colors"
              id="add-note-btn"
            >
              <Plus className="w-4 h-4" />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto space-y-2">
            {notes.length === 0 ? (
              <p className="text-gray-500 text-sm text-center py-4">Nenhum recado ainda</p>
            ) : (
              notes.map((note, index) => (
                <div
                  key={index}
                  className="bg-red-50 p-2 rounded text-sm text-gray-700 flex justify-between items-start gap-2"
                  id={`note-${index}`}
                >
                  <p className="break-words flex-1">{note}</p>
                  <button
                    onClick={() => deleteNote(index)}
                    className="text-gray-400 hover:text-red-600 flex-shrink-0"
                    aria-label="Delete note"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              ))
            )}
          </div>
        </div>
      ) : (
        <button
          onClick={() => setIsOpen(true)}
          className="bg-white text-red-600 rounded-full shadow-lg p-3 hover:shadow-xl transition-all hover:scale-110"
          title="Abrir recados"
          id="notes-toggle"
        >
          📝
        </button>
      )}
    </div>
  )
}
