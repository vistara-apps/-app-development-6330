import React, { useState } from 'react'
import { Plus, Brain, Upload, FileText, Loader2, Trash2, Edit } from 'lucide-react'
import { useApp } from '../contexts/AppContext'
import FlashcardViewer from '../components/FlashcardViewer'
import InputArea from '../components/InputArea'
import { generateFlashcards } from '../services/aiService'

export default function FlashcardsPage() {
  const { state, dispatch } = useApp()
  const [showCreateForm, setShowCreateForm] = useState(false)
  const [selectedSet, setSelectedSet] = useState(null)
  const [isGenerating, setIsGenerating] = useState(false)

  const handleCreateSet = async (title, content, method) => {
    if (state.user.subscriptionStatus === 'free' && method === 'ai') {
      alert('AI flashcard generation is a premium feature. Please upgrade to continue.')
      return
    }

    setIsGenerating(true)
    try {
      let flashcards = []
      
      if (method === 'ai') {
        flashcards = await generateFlashcards(content)
      } else {
        // Manual creation - parse simple Q&A format
        const lines = content.split('\n').filter(line => line.trim())
        for (let i = 0; i < lines.length; i += 2) {
          if (lines[i] && lines[i + 1]) {
            flashcards.push({
              cardId: Date.now() + i,
              question: lines[i].replace(/^Q:?\s*/, ''),
              answer: lines[i + 1].replace(/^A:?\s*/, ''),
              lastReviewed: null,
              nextReview: new Date().toISOString()
            })
          }
        }
      }

      const newSet = {
        setId: Date.now().toString(),
        userId: state.user.userId,
        title,
        createdAt: new Date().toISOString(),
        flashcards
      }

      dispatch({ type: 'ADD_FLASHCARD_SET', payload: newSet })
      setShowCreateForm(false)
    } catch (error) {
      alert('Failed to create flashcards. Please try again.')
      console.error(error)
    }
    setIsGenerating(false)
  }

  const handleDeleteSet = (setId) => {
    if (confirm('Are you sure you want to delete this flashcard set?')) {
      dispatch({ type: 'DELETE_FLASHCARD_SET', payload: setId })
      if (selectedSet?.setId === setId) {
        setSelectedSet(null)
      }
    }
  }

  if (selectedSet) {
    return (
      <div className="max-w-4xl mx-auto">
        <div className="flex items-center justify-between mb-6">
          <button
            onClick={() => setSelectedSet(null)}
            className="text-primary hover:text-primary-600 font-medium"
          >
            ← Back to Sets
          </button>
          <h1 className="text-2xl font-semibold text-gray-900">{selectedSet.title}</h1>
          <div className="w-20" /> {/* Spacer for centering */}
        </div>
        
        <FlashcardViewer flashcardSet={selectedSet} />
      </div>
    )
  }

  return (
    <div className="max-w-4xl mx-auto">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-semibold text-gray-900 mb-2">Flashcards</h1>
          <p className="text-gray-600">Create and study with AI-powered flashcards</p>
        </div>
        <button
          onClick={() => setShowCreateForm(true)}
          className="flex items-center space-x-2 bg-primary text-white px-4 py-2 rounded-lg hover:bg-primary-600 transition-colors"
        >
          <Plus className="h-5 w-5" />
          <span>Create Set</span>
        </button>
      </div>

      {/* Create Form Modal */}
      {showCreateForm && (
        <CreateFlashcardForm
          onSubmit={handleCreateSet}
          onCancel={() => setShowCreateForm(false)}
          isGenerating={isGenerating}
          isPremium={state.user.subscriptionStatus === 'premium'}
        />
      )}

      {/* Flashcard Sets Grid */}
      {state.flashcardSets.length === 0 ? (
        <div className="text-center py-12">
          <Brain className="h-16 w-16 text-gray-400 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">No flashcard sets yet</h3>
          <p className="text-gray-600 mb-6">Create your first set to start studying!</p>
          <button
            onClick={() => setShowCreateForm(true)}
            className="bg-primary text-white px-6 py-3 rounded-lg hover:bg-primary-600 transition-colors"
          >
            Create Your First Set
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {state.flashcardSets.map((set) => (
            <div key={set.setId} className="bg-surface rounded-lg shadow-card p-6 hover:shadow-lg transition-shadow">
              <div className="flex items-start justify-between mb-4">
                <h3 className="text-lg font-semibold text-gray-900 line-clamp-2">
                  {set.title}
                </h3>
                <button
                  onClick={() => handleDeleteSet(set.setId)}
                  className="text-gray-400 hover:text-red-500 transition-colors"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
              
              <div className="space-y-2 mb-4">
                <p className="text-sm text-gray-600">
                  {set.flashcards?.length || 0} cards
                </p>
                <p className="text-sm text-gray-600">
                  Created {new Date(set.createdAt).toLocaleDateString()}
                </p>
              </div>

              <button
                onClick={() => setSelectedSet(set)}
                className="w-full bg-primary text-white py-2 rounded-lg hover:bg-primary-600 transition-colors"
              >
                Study Now
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

function CreateFlashcardForm({ onSubmit, onCancel, isGenerating, isPremium }) {
  const [title, setTitle] = useState('')
  const [content, setContent] = useState('')
  const [method, setMethod] = useState('manual')

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!title.trim() || !content.trim()) return
    onSubmit(title, content, method)
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
      <div className="bg-surface rounded-lg shadow-xl max-w-2xl w-full mx-4 max-h-[90vh] overflow-y-auto">
        <div className="p-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">Create Flashcard Set</h2>
          
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Set Title
              </label>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                placeholder="Enter flashcard set title..."
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Creation Method
              </label>
              <div className="flex space-x-4">
                <label className="flex items-center">
                  <input
                    type="radio"
                    value="manual"
                    checked={method === 'manual'}
                    onChange={(e) => setMethod(e.target.value)}
                    className="mr-2"
                  />
                  Manual Entry
                </label>
                <label className="flex items-center">
                  <input
                    type="radio"
                    value="ai"
                    checked={method === 'ai'}
                    onChange={(e) => setMethod(e.target.value)}
                    className="mr-2"
                    disabled={!isPremium}
                  />
                  AI Generation {!isPremium && '(Premium)'}
                </label>
              </div>
            </div>

            <InputArea
              value={content}
              onChange={setContent}
              method={method}
              placeholder={
                method === 'ai' 
                  ? "Paste your notes, lecture content, or study material here..."
                  : "Enter questions and answers in this format:\nQ: What is photosynthesis?\nA: The process by which plants convert light energy into chemical energy..."
              }
            />

            <div className="flex space-x-4 pt-4">
              <button
                type="button"
                onClick={onCancel}
                className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
                disabled={isGenerating}
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={isGenerating || !title.trim() || !content.trim()}
                className="flex-1 flex items-center justify-center space-x-2 bg-primary text-white px-4 py-2 rounded-lg hover:bg-primary-600 transition-colors disabled:opacity-50"
              >
                {isGenerating ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    <span>Generating...</span>
                  </>
                ) : (
                  <span>Create Flashcards</span>
                )}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  )
}