import { motion } from 'framer-motion'
import { FaYoutube, FaInstagram, FaFacebookF, FaGoogle } from 'react-icons/fa'
import { FiGrid } from 'react-icons/fi'

const tabs = [
  { key: 'all', label: 'All', icon: FiGrid },
  { key: 'youtube', label: 'YouTube', icon: FaYoutube },
  { key: 'instagram', label: 'Instagram', icon: FaInstagram },
  { key: 'facebook', label: 'Facebook', icon: FaFacebookF },
  { key: 'gmb', label: 'Reviews', icon: FaGoogle },
]

export default function PlatformTabs({ active, onSelect, counts }) {
  return (
    <div className="flex gap-1 p-1 rounded-lg bg-stone-100/80 dark:bg-dark-surface-muted/80 border border-stone-200/40 dark:border-dark-border w-fit">
      {tabs.map((t) => {
        const isActive = active === t.key
        const Icon = t.icon
        return (
          <button
            key={t.key}
            onClick={() => onSelect(t.key)}
            className={`relative flex items-center gap-2 px-4 py-2 rounded-md text-sm font-medium cursor-pointer transition-colors
              ${isActive ? 'text-primary dark:text-amber-400' : 'text-stone-500 dark:text-stone-400 hover:text-stone-700 dark:hover:text-stone-200'}`}
          >
            {isActive && (
              <motion.div
                layoutId="tab-bg"
                className="absolute inset-0 bg-white dark:bg-dark-surface-raised rounded-md shadow-sm border border-stone-200/50 dark:border-dark-border"
                transition={{ type: 'spring', stiffness: 400, damping: 28 }}
              />
            )}
            <span className="relative flex items-center gap-2">
              <Icon className="w-4 h-4" />
              {t.label}
              <span className={`tabular-nums ${isActive ? 'text-primary/50 dark:text-amber-400/50' : 'text-stone-400 dark:text-stone-500'}`}>
                {counts[t.key] ?? 0}
              </span>
            </span>
          </button>
        )
      })}
    </div>
  )
}
