import React from 'react'
import { Link, useLocation } from 'react-router-dom'
import { 
  Home, 
  Timer, 
  Brain, 
  CheckSquare, 
  Settings, 
  Crown,
  Menu,
  X
} from 'lucide-react'
import { useState } from 'react'
import { useApp } from '../contexts/AppContext'

const navigation = [
  { name: 'Home', href: '/', icon: Home },
  { name: 'Timer', href: '/timer', icon: Timer },
  { name: 'Flashcards', href: '/flashcards', icon: Brain },
  { name: 'Tasks', href: '/tasks', icon: CheckSquare },
  { name: 'Settings', href: '/settings', icon: Settings },
]

export default function AppShell({ children }) {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const location = useLocation()
  const { state } = useApp()

  return (
    <div className="flex h-screen bg-background">
      {/* Mobile sidebar overlay */}
      {sidebarOpen && (
        <div className="fixed inset-0 z-40 lg:hidden">
          <div className="fixed inset-0 bg-gray-600 bg-opacity-75" onClick={() => setSidebarOpen(false)} />
          <div className="relative flex w-full max-w-xs flex-1 flex-col bg-surface">
            <div className="absolute top-0 right-0 -mr-12 pt-2">
              <button
                type="button"
                className="ml-1 flex h-10 w-10 items-center justify-center rounded-full focus:outline-none focus:ring-2 focus:ring-inset focus:ring-white"
                onClick={() => setSidebarOpen(false)}
              >
                <X className="h-6 w-6 text-white" />
              </button>
            </div>
            <SidebarContent />
          </div>
        </div>
      )}

      {/* Desktop sidebar */}
      <div className="hidden lg:flex lg:w-64 lg:flex-col">
        <div className="flex flex-1 flex-col bg-surface border-r border-gray-200">
          <SidebarContent />
        </div>
      </div>

      {/* Main content */}
      <div className="flex flex-1 flex-col overflow-hidden">
        {/* Top bar */}
        <div className="bg-surface border-b border-gray-200 px-4 py-3">
          <div className="flex items-center justify-between">
            <button
              type="button"
              className="lg:hidden text-gray-500 hover:text-gray-600"
              onClick={() => setSidebarOpen(true)}
            >
              <Menu className="h-6 w-6" />
            </button>
            
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2">
                {state.user.subscriptionStatus === 'free' && (
                  <div className="flex items-center space-x-1 text-sm text-amber-600">
                    <Crown className="h-4 w-4" />
                    <span>Free Plan</span>
                  </div>
                )}
                <span className="text-sm text-gray-600">{state.user.email}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Page content */}
        <main className="flex-1 overflow-y-auto">
          <div className="container mx-auto max-w-container px-4 py-6">
            {children}
          </div>
        </main>
      </div>
    </div>
  )

  function SidebarContent() {
    return (
      <div className="flex flex-1 flex-col">
        {/* Logo */}
        <div className="flex items-center px-6 py-4">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 gradient-bg rounded-lg flex items-center justify-center">
              <Brain className="h-5 w-5 text-white" />
            </div>
            <span className="text-xl font-bold text-gray-900">StudiousAI</span>
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 px-4">
          <ul className="space-y-1">
            {navigation.map((item) => {
              const isActive = location.pathname === item.href
              return (
                <li key={item.name}>
                  <Link
                    to={item.href}
                    className={`group flex items-center px-2 py-2 text-sm font-medium rounded-md transition-colors ${
                      isActive
                        ? 'bg-primary text-white'
                        : 'text-gray-700 hover:bg-gray-100'
                    }`}
                  >
                    <item.icon className="mr-3 h-5 w-5" />
                    {item.name}
                  </Link>
                </li>
              )
            })}
          </ul>
        </nav>

        {/* Upgrade prompt for free users */}
        {state.user.subscriptionStatus === 'free' && (
          <div className="p-4">
            <div className="bg-gradient-to-r from-primary to-accent rounded-lg p-4 text-white">
              <h3 className="text-sm font-medium">Upgrade to Premium</h3>
              <p className="text-xs mt-1 opacity-90">
                Unlock AI flashcards and advanced analytics
              </p>
              <button className="mt-2 bg-white text-primary px-3 py-1 rounded text-xs font-medium hover:bg-gray-100 transition-colors">
                Upgrade Now
              </button>
            </div>
          </div>
        )}
      </div>
    )
  }
}