import { useEffect } from 'react'
import { useLocalStorage } from '../hooks/useLocalStorage'

export default function ThemeToggle() {
  const [theme, setTheme] = useLocalStorage('theme', 'dark')

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
  }, [theme])

  const toggleTheme = () => {
    const newTheme = theme === 'dark' ? 'light' : 'dark'
    setTheme(newTheme)
  }

  return (
    <button
      onClick={toggleTheme}
      className="fixed top-20 right-6 bg-gray-800 hover:bg-gray-700 text-white rounded-full w-12 h-12 shadow-lg flex items-center justify-center z-40 transition-all"
      aria-label="Toggle theme"
    >
      {theme === 'dark' ? '☀️' : '🌙'}
    </button>
  )
}

