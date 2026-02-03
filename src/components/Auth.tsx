import React, { useState } from 'react'
import { supabase } from '../lib/supabase'
import { useTheme } from '../contexts/ThemeContext'

interface AuthProps {
  onAuthSuccess: () => void
}

export const Auth: React.FC<AuthProps> = ({ onAuthSuccess }) => {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [isSignUp, setIsSignUp] = useState(false)
  const [error, setError] = useState('')
  const [successMessage, setSuccessMessage] = useState('')
  const { theme, toggleTheme } = useTheme()

  const handleAuth = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError('')
    setSuccessMessage('')

    try {
      if (isSignUp) {
        const { error } = await supabase.auth.signUp({
          email,
          password,
        })
        if (error) throw error
        setSuccessMessage('Check your email for the confirmation link!')
      } else {
        const { error } = await supabase.auth.signInWithPassword({
          email,
          password,
        })
        if (error) throw error
        // The onAuthStateChange listener in App.tsx will automatically handle the redirect
      }
    } catch (error: any) {
      setError(error.message)
    } finally {
      setLoading(false)
    }
  }

  const toggleAuthMode = () => {
    setIsSignUp(!isSignUp)
    setError('')
    setSuccessMessage('')
    // Keep email and password for better UX
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-900 py-12 px-4 sm:px-6 lg:px-8 relative overflow-hidden transition-colors duration-300">
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23000000' fill-opacity='0.4'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }}></div>
      </div>

      {/* Theme Toggle */}
      <button
        onClick={toggleTheme}
        className="absolute top-4 right-4 p-3 rounded-full bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm hover:bg-white dark:hover:bg-gray-700 transition-all duration-200 shadow-lg z-10"
        aria-label="Toggle theme"
      >
        {theme === 'light' ? (
          <svg className="w-6 h-6 text-gray-700 dark:text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
          </svg>
        ) : (
          <svg className="w-6 h-6 text-gray-700 dark:text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
          </svg>
        )}
      </button>

      <div className={`max-w-md w-full space-y-8 p-8 rounded-2xl shadow-2xl border-2 transition-all duration-500 relative backdrop-blur-sm ${
        isSignUp
          ? theme === 'dark'
            ? 'bg-gradient-to-br from-blue-900/90 to-indigo-900/90 border-blue-700 shadow-blue-900/50'
            : 'bg-gradient-to-br from-blue-50/90 to-indigo-100/90 border-blue-300 shadow-blue-200/50'
          : theme === 'dark'
            ? 'bg-gradient-to-br from-gray-800/95 to-gray-900/95 border-gray-600 shadow-gray-800/50'
            : 'bg-gradient-to-br from-white/95 to-gray-50/95 border-gray-300 shadow-gray-200/50'
      }`}>
        <div className="text-center">
          <div className={`mx-auto h-16 w-16 rounded-full flex items-center justify-center transition-all duration-500 mb-4 ${
            isSignUp
              ? 'bg-gradient-to-r from-blue-500 to-indigo-600 shadow-lg'
              : 'bg-gradient-to-r from-gray-600 to-gray-800 shadow-lg'
          }`}>
            {isSignUp ? (
              <svg className="h-8 w-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z" />
              </svg>
            ) : (
              <svg className="h-8 w-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 16l-4-4m0 0l4-4m-4 4h14m-5 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h7a3 3 0 013 3v1" />
              </svg>
            )}
          </div>
          <h2 className={`text-center text-3xl font-bold transition-all duration-300 ${
            isSignUp
              ? theme === 'dark' ? 'text-blue-200' : 'text-blue-900'
              : theme === 'dark' ? 'text-gray-100' : 'text-gray-900'
          }`}>
            {isSignUp ? 'Create your account' : 'Welcome back'}
          </h2>
          <p className={`mt-3 text-center text-sm transition-all duration-300 ${
            isSignUp
              ? theme === 'dark' ? 'text-blue-300' : 'text-blue-700'
              : theme === 'dark' ? 'text-gray-300' : 'text-gray-600'
          }`}>
            {isSignUp ? 'Join us today and get started' : 'Sign in to continue to your account'}
          </p>
          <div className="mt-4 text-center">
            <span className={`text-sm transition-all duration-300 ${
              isSignUp
                ? theme === 'dark' ? 'text-blue-400' : 'text-blue-600'
                : theme === 'dark' ? 'text-gray-400' : 'text-gray-500'
            }`}>
              {isSignUp ? 'Already have an account?' : "Don't have an account?"}
            </span>
            <button
              onClick={toggleAuthMode}
              className={`ml-1 font-medium focus:outline-none focus:underline transition-all duration-200 ${
                isSignUp
                  ? theme === 'dark' ? 'text-blue-300 hover:text-blue-200' : 'text-blue-800 hover:text-blue-900'
                  : theme === 'dark' ? 'text-primary-400 hover:text-primary-300' : 'text-primary-600 hover:text-primary-500'
              }`}
            >
              {isSignUp ? 'Sign in' : 'Sign up'}
            </button>
          </div>
        </div>

        <form className="mt-8 space-y-6" onSubmit={handleAuth}>
          {error && (
            <div className={`border px-4 py-3 rounded-lg text-sm animate-fade-in flex items-center space-x-2 ${
              isSignUp
                ? 'bg-red-100/80 border-red-300 text-red-800'
                : 'bg-red-50 border-red-200 text-red-600'
            }`}>
              <svg className="w-5 h-5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
              </svg>
              <span>{error}</span>
            </div>
          )}

          {successMessage && (
            <div className={`border px-4 py-3 rounded-lg text-sm animate-fade-in flex items-center space-x-2 ${
              isSignUp
                ? 'bg-green-100/80 border-green-300 text-green-800'
                : 'bg-green-50 border-green-200 text-green-600'
            }`}>
              <svg className="w-5 h-5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
              </svg>
              <span>{successMessage}</span>
            </div>
          )}

          <div className={`space-y-4 transition-all duration-300`}>
            <div className="group">
              <label htmlFor="email" className={`block text-sm font-medium mb-1 transition-colors duration-300 ${
                isSignUp ? 'text-blue-800' : 'text-gray-700'
              }`}>
                Email address
              </label>
              <input
                id="email"
                name="email"
                type="email"
                autoComplete="email"
                required
                className={`mt-1 appearance-none relative block w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:z-10 sm:text-sm transition-all duration-200 ${
                  isSignUp
                    ? theme === 'dark'
                      ? 'bg-gray-800/80 border-blue-600 placeholder-blue-400 text-blue-100 focus:ring-blue-500 focus:border-blue-500 hover:border-blue-500'
                      : 'bg-white/80 border-blue-300 placeholder-blue-400 text-blue-900 focus:ring-blue-500 focus:border-blue-500 hover:border-blue-400'
                    : theme === 'dark'
                      ? 'bg-gray-800 border-gray-600 placeholder-gray-400 text-gray-100 focus:ring-primary-500 focus:border-primary-500 hover:border-gray-500'
                      : 'bg-white border-gray-300 placeholder-gray-500 text-gray-900 focus:ring-primary-500 focus:border-primary-500 hover:border-gray-400'
                }`}
                placeholder={isSignUp ? "Enter your email address" : "Enter your email"}
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value)
                  setError('')
                  setSuccessMessage('')
                }}
              />
            </div>

            <div className="group">
              <label htmlFor="password" className={`block text-sm font-medium mb-1 transition-colors duration-300 ${
                isSignUp ? 'text-blue-800' : 'text-gray-700'
              }`}>
                Password
              </label>
              <input
                id="password"
                name="password"
                type="password"
                autoComplete={isSignUp ? "new-password" : "current-password"}
                required
                className={`mt-1 appearance-none relative block w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:z-10 sm:text-sm transition-all duration-200 ${
                  isSignUp
                    ? theme === 'dark'
                      ? 'bg-gray-800/80 border-blue-600 placeholder-blue-400 text-blue-100 focus:ring-blue-500 focus:border-blue-500 hover:border-blue-500'
                      : 'bg-white/80 border-blue-300 placeholder-blue-400 text-blue-900 focus:ring-blue-500 focus:border-blue-500 hover:border-blue-400'
                    : theme === 'dark'
                      ? 'bg-gray-800 border-gray-600 placeholder-gray-400 text-gray-100 focus:ring-primary-500 focus:border-primary-500 hover:border-gray-500'
                      : 'bg-white border-gray-300 placeholder-gray-500 text-gray-900 focus:ring-primary-500 focus:border-primary-500 hover:border-gray-400'
                }`}
                placeholder={isSignUp ? "Create a strong password" : "Enter your password"}
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value)
                  setError('')
                  setSuccessMessage('')
                }}
              />
              {isSignUp && (
                <p className={`mt-1 text-xs transition-colors duration-300 ${
                  theme === 'dark' ? 'text-blue-400' : 'text-blue-600'
                }`}>
                  Use 8+ characters with a mix of letters, numbers & symbols
                </p>
              )}
            </div>
          </div>

          <div>
            <button
              type="submit"
              disabled={loading}
              className={`group relative w-full flex justify-center py-3 px-4 border border-transparent text-sm font-semibold rounded-lg text-white transition-all duration-200 transform hover:scale-[1.02] active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none shadow-lg ${
                isSignUp
                  ? 'bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500'
                  : 'bg-gradient-to-r from-gray-700 to-gray-900 hover:from-gray-800 hover:to-black focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-500'
              }`}
            >
              {loading ? (
                <span className="flex items-center">
                  <svg className="animate-spin -ml-1 mr-3 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  {isSignUp ? 'Creating account...' : 'Signing in...'}
                </span>
              ) : (
                <span className="flex items-center">
                  {isSignUp ? (
                    <>
                      <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z" />
                      </svg>
                      Create Account
                    </>
                  ) : (
                    <>
                      <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 16l-4-4m0 0l4-4m-4 4h14m-5 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h7a3 3 0 013 3v1" />
                      </svg>
                      Sign In
                    </>
                  )}
                </span>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}