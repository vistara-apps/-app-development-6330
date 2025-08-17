import React, { useState, useEffect } from 'react'
import { ChevronLeft, ChevronRight, RotateCcw, CheckCircle, XCircle } from 'lucide-react'

export default function FlashcardViewer({ flashcardSet }) {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [showAnswer, setShowAnswer] = useState(false)
  const [reviewedCards, setReviewedCards] = useState(new Set())

  const currentCard = flashcardSet.flashcards?.[currentIndex]

  if (!flashcardSet.flashcards || flashcardSet.flashcards.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-600">No flashcards in this set yet.</p>
      </div>
    )
  }

  const nextCard = () => {
    if (currentIndex < flashcardSet.flashcards.length - 1) {
      setCurrentIndex(currentIndex + 1)
      setShowAnswer(false)
    }
  }

  const prevCard = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1)
      setShowAnswer(false)
    }
  }

  const toggleAnswer = () => {
    setShowAnswer(!showAnswer)
  }

  const markAsReviewed = (difficulty) => {
    setReviewedCards(prev => new Set([...prev, currentCard.cardId]))
    // In a real app, you'd update the spaced repetition algorithm here
    nextCard()
  }

  const resetSession = () => {
    setCurrentIndex(0)
    setShowAnswer(false)
    setReviewedCards(new Set())
  }

  return (
    <div className="max-w-2xl mx-auto">
      {/* Progress */}
      <div className="mb-6">
        <div className="flex justify-between text-sm text-gray-600 mb-2">
          <span>Card {currentIndex + 1} of {flashcardSet.flashcards.length}</span>
          <span>{reviewedCards.size} reviewed</span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-2">
          <div
            className="bg-primary h-2 rounded-full transition-all duration-300"
            style={{ width: `${((currentIndex + 1) / flashcardSet.flashcards.length) * 100}%` }}
          />
        </div>
      </div>

      {/* Flashcard */}
      <div 
        className="bg-surface rounded-lg shadow-card min-h-[300px] cursor-pointer"
        onClick={toggleAnswer}
      >
        <div className="p-8 text-center">
          {!showAnswer ? (
            <div>
              <div className="text-sm text-gray-500 mb-4">Question</div>
              <div className="text-xl text-gray-900 leading-relaxed">
                {currentCard.question}
              </div>
              <div className="mt-8 text-sm text-gray-500">
                Click to reveal answer
              </div>
            </div>
          ) : (
            <div>
              <div className="text-sm text-gray-500 mb-2">Question</div>
              <div className="text-lg text-gray-700 mb-6">
                {currentCard.question}
              </div>
              <div className="text-sm text-accent mb-4">Answer</div>
              <div className="text-xl text-gray-900 leading-relaxed">
                {currentCard.answer}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Controls */}
      <div className="mt-6 space-y-4">
        {/* Navigation */}
        <div className="flex justify-between items-center">
          <button
            onClick={prevCard}
            disabled={currentIndex === 0}
            className="flex items-center space-x-2 px-4 py-2 text-gray-600 hover:text-gray-900 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <ChevronLeft className="h-5 w-5" />
            <span>Previous</span>
          </button>

          <button
            onClick={resetSession}
            className="flex items-center space-x-2 px-4 py-2 text-gray-600 hover:text-gray-900"
          >
            <RotateCcw className="h-5 w-5" />
            <span>Reset</span>
          </button>

          <button
            onClick={nextCard}
            disabled={currentIndex === flashcardSet.flashcards.length - 1}
            className="flex items-center space-x-2 px-4 py-2 text-gray-600 hover:text-gray-900 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <span>Next</span>
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>

        {/* Difficulty Rating (only show when answer is revealed) */}
        {showAnswer && (
          <div className="flex justify-center space-x-4">
            <button
              onClick={() => markAsReviewed('hard')}
              className="flex items-center space-x-2 px-4 py-2 bg-red-100 text-red-700 rounded-lg hover:bg-red-200 transition-colors"
            >
              <XCircle className="h-5 w-5" />
              <span>Hard</span>
            </button>
            <button
              onClick={() => markAsReviewed('easy')}
              className="flex items-center space-x-2 px-4 py-2 bg-green-100 text-green-700 rounded-lg hover:bg-green-200 transition-colors"
            >
              <CheckCircle className="h-5 w-5" />
              <span>Easy</span>
            </button>
          </div>
        )}
      </div>

      {/* Session Complete */}
      {currentIndex === flashcardSet.flashcards.length - 1 && reviewedCards.has(currentCard?.cardId) && (
        <div className="mt-8 text-center p-6 bg-green-50 border border-green-200 rounded-lg">
          <h3 className="text-lg font-semibold text-green-900 mb-2">
            Session Complete! 🎉
          </h3>
          <p className="text-green-700 mb-4">
            You've reviewed all {flashcardSet.flashcards.length} cards in this set.
          </p>
          <button
            onClick={resetSession}
            className="bg-green-600 text-white px-6 py-2 rounded-lg hover:bg-green-700 transition-colors"
          >
            Study Again
          </button>
        </div>
      )}
    </div>
  )
}