import React, { createContext, useContext, useReducer, useEffect } from 'react'

const AppContext = createContext()

const initialState = {
  user: {
    userId: 'demo-user',
    email: 'demo@studiousai.com',
    subscriptionStatus: 'free',
    createdAt: new Date().toISOString()
  },
  studySessions: [],
  flashcardSets: [],
  currentSession: null,
  settings: {
    pomodoroLength: 25,
    shortBreak: 5,
    longBreak: 15,
    sessionsUntilLongBreak: 4,
    notifications: true,
    autoStartBreaks: false
  }
}

function appReducer(state, action) {
  switch (action.type) {
    case 'START_SESSION':
      return {
        ...state,
        currentSession: {
          sessionId: Date.now().toString(),
          userId: state.user.userId,
          startTime: new Date().toISOString(),
          type: action.payload.type,
          duration: action.payload.duration
        }
      }
    
    case 'END_SESSION':
      if (!state.currentSession) return state
      const endedSession = {
        ...state.currentSession,
        endTime: new Date().toISOString(),
        completed: true
      }
      return {
        ...state,
        currentSession: null,
        studySessions: [...state.studySessions, endedSession]
      }
    
    case 'ADD_FLASHCARD_SET':
      return {
        ...state,
        flashcardSets: [...state.flashcardSets, action.payload]
      }
    
    case 'UPDATE_FLASHCARD_SET':
      return {
        ...state,
        flashcardSets: state.flashcardSets.map(set =>
          set.setId === action.payload.setId ? action.payload : set
        )
      }
    
    case 'DELETE_FLASHCARD_SET':
      return {
        ...state,
        flashcardSets: state.flashcardSets.filter(set => set.setId !== action.payload)
      }
    
    case 'UPDATE_SETTINGS':
      return {
        ...state,
        settings: { ...state.settings, ...action.payload }
      }
    
    default:
      return state
  }
}

export function AppProvider({ children }) {
  const [state, dispatch] = useReducer(appReducer, initialState)

  // Load data from localStorage on mount
  useEffect(() => {
    const savedData = localStorage.getItem('studiousai-data')
    if (savedData) {
      try {
        const parsedData = JSON.parse(savedData)
        Object.keys(parsedData).forEach(key => {
          if (key === 'settings') {
            dispatch({ type: 'UPDATE_SETTINGS', payload: parsedData[key] })
          }
        })
      } catch (error) {
        console.error('Error loading saved data:', error)
      }
    }
  }, [])

  // Save data to localStorage when state changes
  useEffect(() => {
    localStorage.setItem('studiousai-data', JSON.stringify({
      studySessions: state.studySessions,
      flashcardSets: state.flashcardSets,
      settings: state.settings
    }))
  }, [state.studySessions, state.flashcardSets, state.settings])

  return (
    <AppContext.Provider value={{ state, dispatch }}>
      {children}
    </AppContext.Provider>
  )
}

export function useApp() {
  const context = useContext(AppContext)
  if (!context) {
    throw new Error('useApp must be used within an AppProvider')
  }
  return context
}