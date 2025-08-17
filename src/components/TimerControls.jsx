import React from 'react'
import { Play, Pause, Square, RotateCcw } from 'lucide-react'

const TIMER_STATES = {
  IDLE: 'idle',
  RUNNING: 'running',
  PAUSED: 'paused'
}

export default function TimerControls({ timerState, onStart, onPause, onStop, onReset }) {
  return (
    <div className="flex justify-center space-x-4">
      {timerState === TIMER_STATES.IDLE && (
        <button
          onClick={onStart}
          className="flex items-center space-x-2 bg-primary text-white px-6 py-3 rounded-lg hover:bg-primary-600 transition-colors"
        >
          <Play className="h-5 w-5" />
          <span>Start</span>
        </button>
      )}

      {timerState === TIMER_STATES.RUNNING && (
        <button
          onClick={onPause}
          className="flex items-center space-x-2 bg-amber-500 text-white px-6 py-3 rounded-lg hover:bg-amber-600 transition-colors"
        >
          <Pause className="h-5 w-5" />
          <span>Pause</span>
        </button>
      )}

      {timerState === TIMER_STATES.PAUSED && (
        <button
          onClick={onStart}
          className="flex items-center space-x-2 bg-primary text-white px-6 py-3 rounded-lg hover:bg-primary-600 transition-colors"
        >
          <Play className="h-5 w-5" />
          <span>Resume</span>
        </button>
      )}

      {(timerState === TIMER_STATES.RUNNING || timerState === TIMER_STATES.PAUSED) && (
        <button
          onClick={onStop}
          className="flex items-center space-x-2 bg-red-500 text-white px-6 py-3 rounded-lg hover:bg-red-600 transition-colors"
        >
          <Square className="h-5 w-5" />
          <span>Stop</span>
        </button>
      )}

      <button
        onClick={onReset}
        className="flex items-center space-x-2 bg-gray-500 text-white px-6 py-3 rounded-lg hover:bg-gray-600 transition-colors"
      >
        <RotateCcw className="h-5 w-5" />
        <span>Reset</span>
      </button>
    </div>
  )
}