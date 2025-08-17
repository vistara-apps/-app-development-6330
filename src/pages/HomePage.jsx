import React from 'react'
import { Link } from 'react-router-dom'
import { Timer, Brain, CheckSquare, TrendingUp, Clock, Target } from 'lucide-react'
import { useApp } from '../contexts/AppContext'

export default function HomePage() {
  const { state } = useApp()

  const todaysSessions = state.studySessions.filter(session => {
    const today = new Date().toDateString()
    const sessionDate = new Date(session.startTime).toDateString()
    return sessionDate === today
  })

  const totalStudyTime = todaysSessions.reduce((total, session) => {
    if (session.endTime) {
      const duration = new Date(session.endTime) - new Date(session.startTime)
      return total + duration
    }
    return total
  }, 0)

  const formatTime = (milliseconds) => {
    const minutes = Math.floor(milliseconds / (1000 * 60))
    const hours = Math.floor(minutes / 60)
    if (hours > 0) {
      return `${hours}h ${minutes % 60}m`
    }
    return `${minutes}m`
  }

  const quickActions = [
    {
      name: 'Start Focus Session',
      href: '/timer',
      icon: Timer,
      description: 'Begin a distraction-free study session',
      color: 'bg-primary hover:bg-primary-600'
    },
    {
      name: 'Create Flashcards',
      href: '/flashcards',
      icon: Brain,
      description: 'Generate AI-powered study cards',
      color: 'bg-accent hover:bg-accent-600'
    },
    {
      name: 'Organize Tasks',
      href: '/tasks',
      icon: CheckSquare,
      description: 'Batch and plan your study tasks',
      color: 'bg-purple-500 hover:bg-purple-600'
    }
  ]

  return (
    <div className="space-y-8">
      {/* Welcome Header */}
      <div className="text-center">
        <h1 className="text-5xl font-bold text-gray-900 mb-4">
          Welcome to StudiousAI
        </h1>
        <p className="text-xl text-gray-600 max-w-2xl mx-auto">
          Ace your studies with AI-powered focus and memory tools designed to boost your productivity and retention.
        </p>
      </div>

      {/* Today's Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-surface rounded-lg p-6 shadow-card">
          <div className="flex items-center">
            <div className="p-2 bg-primary bg-opacity-10 rounded-lg">
              <Clock className="h-6 w-6 text-primary" />
            </div>
            <div className="ml-4">
              <p className="text-sm text-gray-600">Today's Study Time</p>
              <p className="text-2xl font-semibold text-gray-900">
                {formatTime(totalStudyTime)}
              </p>
            </div>
          </div>
        </div>

        <div className="bg-surface rounded-lg p-6 shadow-card">
          <div className="flex items-center">
            <div className="p-2 bg-accent bg-opacity-10 rounded-lg">
              <Target className="h-6 w-6 text-accent" />
            </div>
            <div className="ml-4">
              <p className="text-sm text-gray-600">Sessions Completed</p>
              <p className="text-2xl font-semibold text-gray-900">
                {todaysSessions.length}
              </p>
            </div>
          </div>
        </div>

        <div className="bg-surface rounded-lg p-6 shadow-card">
          <div className="flex items-center">
            <div className="p-2 bg-purple-500 bg-opacity-10 rounded-lg">
              <TrendingUp className="h-6 w-6 text-purple-500" />
            </div>
            <div className="ml-4">
              <p className="text-sm text-gray-600">Flashcard Sets</p>
              <p className="text-2xl font-semibold text-gray-900">
                {state.flashcardSets.length}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div>
        <h2 className="text-2xl font-semibold text-gray-900 mb-6">Quick Actions</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {quickActions.map((action) => (
            <Link
              key={action.name}
              to={action.href}
              className="group block"
            >
              <div className="bg-surface rounded-lg p-6 shadow-card hover:shadow-lg transition-shadow">
                <div className="flex items-center mb-4">
                  <div className={`p-3 rounded-lg text-white ${action.color} group-hover:scale-110 transition-transform`}>
                    <action.icon className="h-6 w-6" />
                  </div>
                  <h3 className="ml-4 text-lg font-semibold text-gray-900">
                    {action.name}
                  </h3>
                </div>
                <p className="text-gray-600">{action.description}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>

      {/* Recent Activity */}
      <div>
        <h2 className="text-2xl font-semibold text-gray-900 mb-6">Recent Activity</h2>
        <div className="bg-surface rounded-lg shadow-card">
          {state.studySessions.length === 0 ? (
            <div className="p-8 text-center">
              <Timer className="h-12 w-12 text-gray-400 mx-auto mb-4" />
              <p className="text-gray-600">No study sessions yet. Start your first session!</p>
              <Link
                to="/timer"
                className="mt-4 inline-block bg-primary text-white px-4 py-2 rounded-lg hover:bg-primary-600 transition-colors"
              >
                Start Studying
              </Link>
            </div>
          ) : (
            <div className="divide-y divide-gray-200">
              {state.studySessions.slice(-5).reverse().map((session, index) => (
                <div key={session.sessionId} className="p-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center">
                      <div className="p-2 bg-primary bg-opacity-10 rounded-lg">
                        <Timer className="h-4 w-4 text-primary" />
                      </div>
                      <div className="ml-3">
                        <p className="text-sm font-medium text-gray-900">
                          Study Session
                        </p>
                        <p className="text-sm text-gray-600">
                          {new Date(session.startTime).toLocaleString()}
                        </p>
                      </div>
                    </div>
                    <div className="text-sm text-gray-600">
                      {session.endTime && formatTime(new Date(session.endTime) - new Date(session.startTime))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}