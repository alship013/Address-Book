import React, { useState } from 'react'
import { DocumentPlusIcon, XMarkIcon } from '@heroicons/react/24/outline'
import { useTheme } from '../contexts/ThemeContext'

interface SeedDataModalProps {
  isOpen: boolean
  onClose: () => void
  onConfirm: (count: number) => void
  loading?: boolean
}

export const SeedDataModal: React.FC<SeedDataModalProps> = ({
  isOpen,
  onClose,
  onConfirm,
  loading = false
}) => {
  const [count, setCount] = useState(10)
  const { theme } = useTheme()

  if (!isOpen) return null

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    onConfirm(count)
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className={`rounded-lg p-6 w-full max-w-md transition-colors duration-300 ${
        theme === 'dark' ? 'bg-gray-800' : 'bg-white'
      }`}>
        <div className="flex items-center justify-between mb-4">
          <h2 className={`text-xl font-bold flex items-center gap-2 transition-colors duration-300 ${
            theme === 'dark' ? 'text-gray-100' : 'text-gray-900'
          }`}>
            <DocumentPlusIcon className="w-5 h-5" />
            Add Dummy Contacts
          </h2>
          <button
            onClick={onClose}
            className={`p-1 transition-colors duration-200 ${
              theme === 'dark' ? 'text-gray-400 hover:text-gray-200' : 'text-gray-400 hover:text-gray-600'
            }`}
          >
            <XMarkIcon className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className={`block text-sm font-medium mb-2 transition-colors duration-300 ${
              theme === 'dark' ? 'text-gray-300' : 'text-gray-700'
            }`}>
              Number of contacts to add:
            </label>
            <div className="flex items-center gap-4">
              <input
                type="range"
                min="1"
                max="50"
                value={count}
                onChange={(e) => setCount(Number(e.target.value))}
                className="flex-1"
                disabled={loading}
              />
              <div className="w-16 text-center">
                <input
                  type="number"
                  min="1"
                  max="50"
                  value={count}
                  onChange={(e) => {
                    const val = Number(e.target.value)
                    if (val >= 1 && val <= 50) {
                      setCount(val)
                    }
                  }}
                  className={`w-full px-2 py-1 text-center border rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500 transition-colors duration-300 ${
                    theme === 'dark'
                      ? 'bg-gray-700 border-gray-600 text-gray-100'
                      : 'bg-white border-gray-300 text-gray-900'
                  }`}
                  disabled={loading}
                />
              </div>
            </div>
            <div className={`flex justify-between text-xs mt-1 transition-colors duration-300 ${
              theme === 'dark' ? 'text-gray-400' : 'text-gray-500'
            }`}>
              <span>1</span>
              <span>25</span>
              <span>50</span>
            </div>
          </div>

          <div className={`p-3 rounded-md transition-colors duration-300 ${
            theme === 'dark' ? 'bg-gray-700' : 'bg-gray-50'
          }`}>
            <p className={`text-sm transition-colors duration-300 ${
              theme === 'dark' ? 'text-gray-300' : 'text-gray-600'
            }`}>
              This will add <span className="font-semibold text-primary-600">{count}</span> random contacts
              with realistic names, emails, phone numbers, and addresses to your address book.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <button
              type="button"
              onClick={onClose}
              disabled={loading}
              className={`px-4 py-2 border rounded-md transition-colors disabled:opacity-50 disabled:cursor-not-allowed ${
                theme === 'dark'
                  ? 'text-gray-300 hover:text-gray-100 border-gray-600 hover:bg-gray-700'
                  : 'text-gray-600 hover:text-gray-800 border-gray-300 hover:bg-gray-50'
              }`}
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading}
              className="px-4 py-2 bg-primary-600 text-white rounded-md hover:bg-primary-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            >
              {loading ? (
                <>
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                  Adding...
                </>
              ) : (
                <>
                  <DocumentPlusIcon className="w-4 h-4" />
                  Add {count} Contacts
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}