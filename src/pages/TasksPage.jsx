import React, { useState } from 'react'
import { Plus, Clock, CheckSquare, Circle, Trash2, Tag } from 'lucide-react'

const TASK_TYPES = {
  READING: 'reading',
  WRITING: 'writing',
  PRACTICE: 'practice',
  RESEARCH: 'research',
  REVIEW: 'review'
}

export default function TasksPage() {
  const [tasks, setTasks] = useState([])
  const [showAddForm, setShowAddForm] = useState(false)
  const [batchedTasks, setBatchedTasks] = useState([])

  const addTask = (taskData) => {
    const newTask = {
      id: Date.now().toString(),
      ...taskData,
      completed: false,
      createdAt: new Date().toISOString()
    }
    setTasks(prev => [...prev, newTask])
    setShowAddForm(false)
  }

  const toggleTask = (taskId) => {
    setTasks(prev => prev.map(task =>
      task.id === taskId ? { ...task, completed: !task.completed } : task
    ))
  }

  const deleteTask = (taskId) => {
    setTasks(prev => prev.filter(task => task.id !== taskId))
  }

  const batchTasks = () => {
    const grouped = tasks.reduce((acc, task) => {
      if (!task.completed) {
        const type = task.type
        if (!acc[type]) acc[type] = []
        acc[type].push(task)
      }
      return acc
    }, {})

    const batched = Object.entries(grouped).map(([type, tasks]) => ({
      type,
      tasks,
      estimatedTime: tasks.reduce((sum, task) => sum + task.estimatedTime, 0)
    }))

    setBatchedTasks(batched)
  }

  const getTypeColor = (type) => {
    const colors = {
      [TASK_TYPES.READING]: 'bg-blue-100 text-blue-800',
      [TASK_TYPES.WRITING]: 'bg-green-100 text-green-800',
      [TASK_TYPES.PRACTICE]: 'bg-purple-100 text-purple-800',
      [TASK_TYPES.RESEARCH]: 'bg-orange-100 text-orange-800',
      [TASK_TYPES.REVIEW]: 'bg-pink-100 text-pink-800'
    }
    return colors[type] || 'bg-gray-100 text-gray-800'
  }

  return (
    <div className="max-w-4xl mx-auto">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-semibold text-gray-900 mb-2">Task Batching</h1>
          <p className="text-gray-600">Group similar tasks to minimize context switching</p>
        </div>
        <div className="flex space-x-3">
          <button
            onClick={batchTasks}
            className="flex items-center space-x-2 bg-accent text-white px-4 py-2 rounded-lg hover:bg-accent-600 transition-colors"
          >
            <Tag className="h-5 w-5" />
            <span>Batch Tasks</span>
          </button>
          <button
            onClick={() => setShowAddForm(true)}
            className="flex items-center space-x-2 bg-primary text-white px-4 py-2 rounded-lg hover:bg-primary-600 transition-colors"
          >
            <Plus className="h-5 w-5" />
            <span>Add Task</span>
          </button>
        </div>
      </div>

      {/* Add Task Form */}
      {showAddForm && (
        <AddTaskForm onAdd={addTask} onCancel={() => setShowAddForm(false)} />
      )}

      {/* Batched Tasks */}
      {batchedTasks.length > 0 && (
        <div className="mb-8">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Recommended Batches</h2>
          <div className="space-y-4">
            {batchedTasks.map((batch, index) => (
              <div key={index} className="bg-surface rounded-lg shadow-card p-4">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center space-x-2">
                    <span className={`px-2 py-1 rounded text-xs font-medium ${getTypeColor(batch.type)}`}>
                      {batch.type.charAt(0).toUpperCase() + batch.type.slice(1)}
                    </span>
                    <span className="text-sm text-gray-600">
                      {batch.tasks.length} tasks
                    </span>
                  </div>
                  <div className="flex items-center space-x-1 text-sm text-gray-600">
                    <Clock className="h-4 w-4" />
                    <span>{batch.estimatedTime} min</span>
                  </div>
                </div>
                <div className="space-y-2">
                  {batch.tasks.map(task => (
                    <div key={task.id} className="text-sm text-gray-700">
                      • {task.title}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Task List */}
      <div>
        <h2 className="text-lg font-semibold text-gray-900 mb-4">All Tasks</h2>
        {tasks.length === 0 ? (
          <div className="text-center py-12 bg-surface rounded-lg shadow-card">
            <CheckSquare className="h-16 w-16 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">No tasks yet</h3>
            <p className="text-gray-600 mb-6">Add your first task to get started with batching!</p>
            <button
              onClick={() => setShowAddForm(true)}
              className="bg-primary text-white px-6 py-3 rounded-lg hover:bg-primary-600 transition-colors"
            >
              Add Your First Task
            </button>
          </div>
        ) : (
          <div className="space-y-3">
            {tasks.map(task => (
              <div
                key={task.id}
                className={`bg-surface rounded-lg shadow-card p-4 ${task.completed ? 'opacity-60' : ''}`}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <button
                      onClick={() => toggleTask(task.id)}
                      className={`transition-colors ${
                        task.completed ? 'text-green-600' : 'text-gray-400 hover:text-green-600'
                      }`}
                    >
                      {task.completed ? <CheckSquare className="h-5 w-5" /> : <Circle className="h-5 w-5" />}
                    </button>
                    <div>
                      <h3 className={`font-medium ${task.completed ? 'line-through text-gray-500' : 'text-gray-900'}`}>
                        {task.title}
                      </h3>
                      {task.description && (
                        <p className="text-sm text-gray-600">{task.description}</p>
                      )}
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-3">
                    <span className={`px-2 py-1 rounded text-xs font-medium ${getTypeColor(task.type)}`}>
                      {task.type}
                    </span>
                    <div className="flex items-center space-x-1 text-sm text-gray-600">
                      <Clock className="h-4 w-4" />
                      <span>{task.estimatedTime}m</span>
                    </div>
                    <button
                      onClick={() => deleteTask(task.id)}
                      className="text-gray-400 hover:text-red-500 transition-colors"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

function AddTaskForm({ onAdd, onCancel }) {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    type: TASK_TYPES.READING,
    estimatedTime: 30
  })

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!formData.title.trim()) return
    onAdd(formData)
  }

  return (
    <div className="bg-surface rounded-lg shadow-card p-6 mb-8">
      <h3 className="text-lg font-semibold text-gray-900 mb-4">Add New Task</h3>
      
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Task Title
          </label>
          <input
            type="text"
            value={formData.title}
            onChange={(e) => setFormData(prev => ({ ...prev, title: e.target.value }))}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
            placeholder="Enter task title..."
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Description (Optional)
          </label>
          <textarea
            value={formData.description}
            onChange={(e) => setFormData(prev => ({ ...prev, description: e.target.value }))}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
            rows="2"
            placeholder="Enter task description..."
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Task Type
            </label>
            <select
              value={formData.type}
              onChange={(e) => setFormData(prev => ({ ...prev, type: e.target.value }))}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
            >
              <option value={TASK_TYPES.READING}>Reading</option>
              <option value={TASK_TYPES.WRITING}>Writing</option>
              <option value={TASK_TYPES.PRACTICE}>Practice</option>
              <option value={TASK_TYPES.RESEARCH}>Research</option>
              <option value={TASK_TYPES.REVIEW}>Review</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Estimated Time (minutes)
            </label>
            <input
              type="number"
              value={formData.estimatedTime}
              onChange={(e) => setFormData(prev => ({ ...prev, estimatedTime: parseInt(e.target.value) || 0 }))}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
              min="5"
              step="5"
            />
          </div>
        </div>

        <div className="flex space-x-3 pt-4">
          <button
            type="button"
            onClick={onCancel}
            className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="flex-1 bg-primary text-white px-4 py-2 rounded-lg hover:bg-primary-600 transition-colors"
          >
            Add Task
          </button>
        </div>
      </form>
    </div>
  )
}