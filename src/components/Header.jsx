import { motion } from 'framer-motion'
import { useTheme } from '../context/ThemeContext'
import { FiSun, FiMoon } from 'react-icons/fi'
import logo from '../assets/fernandez-logo.svg'

export default function Header() {
  const { dark, toggle } = useTheme()

  return (
    <header className="h-14 border-b bg-white/80 dark:bg-dark-surface/80 backdrop-blur-md border-stone-200/50 dark:border-dark-border flex items-center px-6 shrink-0">
      <img src={logo} alt="Fernandez" className="h-8 w-auto dark:brightness-0 dark:invert" />
      <div className="flex-1" />
      <button
        onClick={toggle}
        aria-label="Toggle theme"
        className="relative w-14 h-7 rounded-full cursor-pointer bg-stone-200 dark:bg-dark-surface-muted border border-stone-300/40 dark:border-dark-border transition-colors"
      >
        <motion.div
          layout
          transition={{ type: 'spring', stiffness: 500, damping: 30 }}
          className="absolute top-0.5 w-6 h-6 rounded-full flex items-center justify-center bg-white dark:bg-stone-600 shadow-sm"
          style={{ left: dark ? '1.75rem' : '0.125rem' }}
        >
          {dark ? <FiMoon className="w-3.5 h-3.5 text-amber-400" /> : <FiSun className="w-3.5 h-3.5 text-primary" />}
        </motion.div>
      </button>
    </header>
  )
}
