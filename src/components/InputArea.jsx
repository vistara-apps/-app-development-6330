import React from 'react'
import { Upload, FileText } from 'lucide-react'

export default function InputArea({ value, onChange, method, placeholder }) {
  const handleFileUpload = (event) => {
    const file = event.target.files[0]
    if (file && file.type === 'text/plain') {
      const reader = new FileReader()
      reader.onload = (e) => {
        onChange(e.target.result)
      }
      reader.readAsText(file)
    } else {
      alert('Please select a text file (.txt)')
    }
  }

  return (
    <div className="space-y-2">
      <label className="block text-sm font-medium text-gray-700">
        Content
      </label>
      
      {method === 'ai' && (
        <div className="flex space-x-2 mb-2">
          <button
            type="button"
            onClick={() => document.getElementById('file-upload').click()}
            className="flex items-center space-x-2 px-3 py-1 text-sm border border-gray-300 rounded hover:bg-gray-50"
          >
            <Upload className="h-4 w-4" />
            <span>Upload Text File</span>
          </button>
          <input
            id="file-upload"
            type="file"
            accept=".txt"
            onChange={handleFileUpload}
            className="hidden"
          />
        </div>
      )}

      <textarea
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full h-48 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent resize-none"
        placeholder={placeholder}
        required
      />

      {method === 'manual' && (
        <p className="text-xs text-gray-500">
          Format: Question on one line, answer on the next line. Repeat for multiple cards.
        </p>
      )}
    </div>
  )
}