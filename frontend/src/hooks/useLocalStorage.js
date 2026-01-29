import { useState, useEffect } from 'react'

// Custom hook for managing localStorage with React state
export const useLocalStorage = (key, initialValue) => {
  // Get value from localStorage or use initial value
  const [storedValue, setStoredValue] = useState(() => {
    try {
      const item = window.localStorage.getItem(key)
      return item ? JSON.parse(item) : initialValue
    } catch (error) {
      console.warn(`Error reading localStorage key "${key}":`, error)
      return initialValue
    }
  })

  // Return a wrapped version of useState's setter function that persists the new value to localStorage
  const setValue = (value) => {
    try {
      // Allow value to be a function so we have the same API as useState
      const valueToStore = value instanceof Function ? value(storedValue) : value
      setStoredValue(valueToStore)
      window.localStorage.setItem(key, JSON.stringify(valueToStore))
    } catch (error) {
      console.warn(`Error setting localStorage key "${key}":`, error)
    }
  }

  // Remove item from localStorage
  const removeValue = () => {
    try {
      window.localStorage.removeItem(key)
      setStoredValue(initialValue)
    } catch (error) {
      console.warn(`Error removing localStorage key "${key}":`, error)
    }
  }

  return [storedValue, setValue, removeValue]
}

// Hook for managing user preferences
export const useUserPreferences = () => {
  const [preferences, setPreferences, removePreferences] = useLocalStorage('vitalsvantage_preferences', {
    theme: 'light',
    language: 'en',
    notifications: true,
    autoSave: true,
    dashboardLayout: 'default'
  })

  const updatePreference = (key, value) => {
    setPreferences(prev => ({
      ...prev,
      [key]: value
    }))
  }

  return {
    preferences,
    updatePreference,
    resetPreferences: removePreferences
  }
}

// Hook for managing recent searches
export const useRecentSearches = (maxItems = 10) => {
  const [searches, setSearches] = useLocalStorage('vitalsvantage_recent_searches', [])

  const addSearch = (searchTerm) => {
    if (!searchTerm || typeof searchTerm !== 'string') return

    setSearches(prev => {
      // Remove existing occurrence if any
      const filtered = prev.filter(item => item !== searchTerm)
      // Add to beginning and limit to maxItems
      return [searchTerm, ...filtered].slice(0, maxItems)
    })
  }

  const removeSearch = (searchTerm) => {
    setSearches(prev => prev.filter(item => item !== searchTerm))
  }

  const clearSearches = () => {
    setSearches([])
  }

  return {
    searches,
    addSearch,
    removeSearch,
    clearSearches
  }
}

// Hook for managing form drafts
export const useFormDraft = (formKey) => {
  const [draft, setDraft, removeDraft] = useLocalStorage(`vitalsvantage_draft_${formKey}`, null)

  const saveDraft = (formData) => {
    setDraft({
      data: formData,
      timestamp: new Date().toISOString()
    })
  }

  const loadDraft = () => {
    if (!draft) return null
    
    // Check if draft is older than 24 hours
    const draftAge = new Date() - new Date(draft.timestamp)
    const maxAge = 24 * 60 * 60 * 1000 // 24 hours in milliseconds
    
    if (draftAge > maxAge) {
      removeDraft()
      return null
    }
    
    return draft.data
  }

  const clearDraft = () => {
    removeDraft()
  }

  return {
    saveDraft,
    loadDraft,
    clearDraft,
    hasDraft: !!draft
  }
}