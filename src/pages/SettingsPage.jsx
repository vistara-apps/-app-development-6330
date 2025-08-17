import React, { useState } from 'react'
import { Save, Bell, Clock, Zap, Crown } from 'lucide-react'
import { useApp } from '../contexts/AppContext'

export default function SettingsPage() {
  const { state, dispatch } = useApp()
  const [settings, setSettings] = useState(state.settings)
  const [saved, setSaved] = useState(false)

  const handleSave = () => {
    dispatch({ type: 'UPDATE_SETTINGS', payload: settings })
    setSaved(true)
    setTimeout(() => setSaved(false), 2000)

    // Request notification permission if notifications are enabled
    if (settings.notifications && 'Notification' in window && Notification.permission === 'default') {
      Notification.requestPermission()
    }
  }

  const updateSetting = (key, value) => {
    setSettings(prev => ({ ...prev, [key]: value }))
  }

  return (
    <div className="max-w-2xl mx-auto">
      <div className="mb-8">
        <h1 className="text-2xl font-semibold text-gray-900 mb-2">Settings</h1>
        <p className="text-gray-600">Customize your study experience</p>
      </div>

      <div className="space-y-6">
        {/* Pomodoro Settings */}
        <div className="bg-surface rounded-lg shadow-card p-6">
          <div className="flex items-center space-x-2 mb-4">
            <Clock className="h-5 w-5 text-primary" />
            <h2 className="text-lg font-semibold text-gray-900">Pomodoro Timer</h2>
          </div>
          
          <div className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Focus Length (minutes)
                </label>
                <input
                  type="number"
                  value={settings.pomodoroLength}
                  onChange={(e) => updateSetting('pomodoroLength', parseInt(e.target.value) || 25)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                  min="5"
                  max="60"
                  step="5"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Short Break (minutes)
                </label>
                <input
                  type="number"
                  value={settings.shortBreak}
                  onChange={(e) => updateSetting('shortBreak', parseInt(e.target.value) || 5)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                  min="1"
                  max="30"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Long Break (minutes)
                </label>
                <input
                  type="number"
                  value={settings.longBreak}
                  onChange={(e) => updateSetting('longBreak', parseInt(e.target.value) || 15)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                  min="5"
                  max="60"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Sessions until long break
              </label>
              <select
                value={settings.sessionsUntilLongBreak}
                onChange={(e) => updateSetting('sessionsUntilLongBreak', parseInt(e.target.value))}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
              >
                <option value={2}>2 sessions</option>
                <option value={3}>3 sessions</option>
                <option value={4}>4 sessions</option>
                <option value={5}>5 sessions</option>
              </select>
            </div>

            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-700">Auto-start breaks</p>
                <p className="text-sm text-gray-500">Automatically start break timers</p>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={settings.autoStartBreaks}
                  onChange={(e) => updateSetting('autoStartBreaks', e.target.checked)}
                  className="sr-only peer"
                />
                <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
              </label>
            </div>
          </div>
        </div>

        {/* Notifications */}
        <div className="bg-surface rounded-lg shadow-card p-6">
          <div className="flex items-center space-x-2 mb-4">
            <Bell className="h-5 w-5 text-primary" />
            <h2 className="text-lg font-semibold text-gray-900">Notifications</h2>
          </div>
          
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-700">Enable notifications</p>
              <p className="text-sm text-gray-500">Get notified when sessions complete</p>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input
                type="checkbox"
                checked={settings.notifications}
                onChange={(e) => updateSetting('notifications', e.target.checked)}
                className="sr-only peer"
              />
              <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
            </label>
          </div>
        </div>

        {/* Subscription */}
        <div className="bg-surface rounded-lg shadow-card p-6">
          <div className="flex items-center space-x-2 mb-4">
            <Crown className="h-5 w-5 text-amber-500" />
            <h2 className="text-lg font-semibold text-gray-900">Subscription</h2>
          </div>
          
          <div className="space-y-4">
            <div className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
              <div>
                <p className="font-medium text-gray-900">
                  {state.user.subscriptionStatus === 'free' ? 'Free Plan' : 'Premium Plan'}
                </p>
                <p className="text-sm text-gray-600">
                  {state.user.subscriptionStatus === 'free' 
                    ? 'Basic timer and note-taking features'
                    : 'AI flashcards, advanced analytics, and more'
                  }
                </p>
              </div>
              {state.user.subscriptionStatus === 'free' && (
                <button className="bg-gradient-to-r from-primary to-accent text-white px-6 py-2 rounded-lg hover:shadow-lg transition-all">
                  Upgrade to Premium
                </button>
              )}
            </div>

            {state.user.subscriptionStatus === 'free' && (
              <div className="p-4 bg-amber-50 border border-amber-200 rounded-lg">
                <h3 className="font-medium text-amber-900 mb-2">Premium Features</h3>
                <ul className="text-sm text-amber-800 space-y-1">
                  <li>• AI-powered flashcard generation</li>
                  <li>• Advanced study analytics</li>
                  <li>• Unlimited flashcard sets</li>
                  <li>• Priority support</li>
                </ul>
              </div>
            )}
          </div>
        </div>

        {/* Save Button */}
        <div className="flex justify-end">
          <button
            onClick={handleSave}
            className={`flex items-center space-x-2 px-6 py-3 rounded-lg transition-all ${
              saved 
                ? 'bg-green-600 text-white' 
                : 'bg-primary text-white hover:bg-primary-600'
            }`}
          >
            {saved ? (
              <>
                <Zap className="h-5 w-5" />
                <span>Saved!</span>
              </>
            ) : (
              <>
                <Save className="h-5 w-5" />
                <span>Save Settings</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  )
}