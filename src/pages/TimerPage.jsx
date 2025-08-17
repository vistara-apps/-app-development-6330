import React, { useState, useEffect, useRef } from 'react'
import { Play, Pause, Square, RotateCcw, Settings } from 'lucide-react'
import { useApp } from '../contexts/AppContext'
import TimerControls from '../components/TimerControls'

const TIMER_STATES = {
  IDLE: 'idle',
  RUNNING: 'running',
  PAUSED: 'paused',
  BREAK: 'break'
}

export default function TimerPage() {
  const { state, dispatch } = useApp()
  const [timerState, setTimerState] = useState(TIMER_STATES.IDLE)
  const [timeLeft, setTimeLeft] = useState(state.settings.pomodoroLength * 60)
  const [sessionCount, setSessionCount] = useState(0)
  const [currentType, setCurrentType] = useState('focus')
  const intervalRef = useRef(null)

  useEffect(() => {
    if (timerState === TIMER_STATES.RUNNING) {
      intervalRef.current = setInterval(() => {
        setTimeLeft(prev => {
          if (prev <= 1) {
            handleTimerComplete()
            return 0
          }
          return prev - 1
        })
      }, 1000)
    } else {
      clearInterval(intervalRef.current)
    }

    return () => clearInterval(intervalRef.current)
  }, [timerState])

  const handleTimerComplete = () => {
    setTimerState(TIMER_STATES.IDLE)
    
    if (currentType === 'focus') {
      dispatch({ type: 'END_SESSION' })
      setSessionCount(prev => prev + 1)
      
      // Determine next break type
      const isLongBreak = (sessionCount + 1) % state.settings.sessionsUntilLongBreak === 0
      const nextBreakTime = isLongBreak ? state.settings.longBreak : state.settings.shortBreak
      
      if (state.settings.autoStartBreaks) {
        setCurrentType('break')
        setTimeLeft(nextBreakTime * 60)
        setTimerState(TIMER_STATES.RUNNING)
      } else {
        setTimeLeft(nextBreakTime * 60)
        setCurrentType('break')
      }
    } else {
      // Break completed, reset to focus
      setCurrentType('focus')
      setTimeLeft(state.settings.pomodoroLength * 60)
    }

    // Show notification
    if (state.settings.notifications && 'Notification' in window) {
      new Notification(`${currentType === 'focus' ? 'Focus session' : 'Break'} completed!`)
    }
  }

  const startTimer = () => {
    if (currentType === 'focus' && timerState === TIMER_STATES.IDLE) {
      dispatch({
        type: 'START_SESSION',
        payload: {
          type: 'focus',
          duration: state.settings.pomodoroLength
        }
      })
    }
    setTimerState(TIMER_STATES.RUNNING)
  }

  const pauseTimer = () => {
    setTimerState(TIMER_STATES.PAUSED)
  }

  const stopTimer = () => {
    setTimerState(TIMER_STATES.IDLE)
    if (state.currentSession) {
      dispatch({ type: 'END_SESSION' })
    }
    resetTimer()
  }

  const resetTimer = () => {
    setTimerState(TIMER_STATES.IDLE)
    setCurrentType('focus')
    setTimeLeft(state.settings.pomodoroLength * 60)
    clearInterval(intervalRef.current)
  }

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`
  }

  const progress = currentType === 'focus' 
    ? ((state.settings.pomodoroLength * 60 - timeLeft) / (state.settings.pomodoroLength * 60)) * 100
    : currentType === 'break' && sessionCount % state.settings.sessionsUntilLongBreak === 0
    ? ((state.settings.longBreak * 60 - timeLeft) / (state.settings.longBreak * 60)) * 100
    : ((state.settings.shortBreak * 60 - timeLeft) / (state.settings.shortBreak * 60)) * 100

  return (
    <div className="max-w-2xl mx-auto">
      <div className="text-center mb-8">
        <h1 className="text-2xl font-semibold text-gray-900 mb-2">Focus Timer</h1>
        <p className="text-gray-600">
          Stay focused with the Pomodoro Technique
        </p>
      </div>

      <div className="bg-surface rounded-lg shadow-card p-8">
        {/* Timer Display */}
        <div className="text-center mb-8">
          <div className="mb-4">
            <span className={`inline-block px-3 py-1 rounded-full text-sm font-medium ${
              currentType === 'focus' 
                ? 'bg-primary bg-opacity-10 text-primary' 
                : 'bg-accent bg-opacity-10 text-accent'
            }`}>
              {currentType === 'focus' ? 'Focus Session' : 'Break Time'}
            </span>
          </div>
          
          <div className="text-6xl font-bold text-gray-900 mb-4 font-mono">
            {formatTime(timeLeft)}
          </div>

          {/* Progress Bar */}
          <div className="w-full bg-gray-200 rounded-full h-2 mb-6">
            <div
              className={`h-2 rounded-full transition-all duration-1000 ${
                currentType === 'focus' ? 'bg-primary' : 'bg-accent'
              }`}
              style={{ width: `${progress}%` }}
            />
          </div>

          {/* Session Counter */}
          <div className="flex justify-center space-x-2 mb-6">
            {Array.from({ length: state.settings.sessionsUntilLongBreak }).map((_, index) => (
              <div
                key={index}
                className={`w-3 h-3 rounded-full ${
                  index < sessionCount % state.settings.sessionsUntilLongBreak
                    ? 'bg-primary'
                    : 'bg-gray-300'
                }`}
              />
            ))}
          </div>
        </div>

        {/* Controls */}
        <TimerControls
          timerState={timerState}
          onStart={startTimer}
          onPause={pauseTimer}
          onStop={stopTimer}
          onReset={resetTimer}
        />

        {/* Stats */}
        <div className="grid grid-cols-2 gap-4 mt-8 pt-6 border-t border-gray-200">
          <div className="text-center">
            <p className="text-2xl font-semibold text-gray-900">{sessionCount}</p>
            <p className="text-sm text-gray-600">Sessions Today</p>
          </div>
          <div className="text-center">
            <p className="text-2xl font-semibold text-gray-900">
              {Math.floor(sessionCount * state.settings.pomodoroLength / 60)}h {(sessionCount * state.settings.pomodoroLength) % 60}m
            </p>
            <p className="text-sm text-gray-600">Total Focus Time</p>
          </div>
        </div>
      </div>

      {/* Blocked Sites Notice */}
      {timerState === TIMER_STATES.RUNNING && currentType === 'focus' && (
        <div className="mt-6 bg-amber-50 border border-amber-200 rounded-lg p-4">
          <p className="text-amber-800 text-sm">
            <strong>Focus Mode Active:</strong> Distracting websites are blocked during this session.
          </p>
        </div>
      )}
    </div>
  )
}