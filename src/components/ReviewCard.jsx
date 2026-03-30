import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FiStar, FiUser, FiExternalLink, FiEye, FiX } from 'react-icons/fi'

function timeAgo(d) {
  const h = Math.floor((Date.now() - new Date(d)) / 3600000)
  if (h < 1) return 'Now'
  if (h < 24) return `${h}h`
  const days = Math.floor(h / 24)
  return days < 30 ? `${days}d` : `${Math.floor(days / 30)}mo`
}

function Stars({ rating, size = 'sm' }) {
  const cls = size === 'lg' ? 'w-5 h-5' : 'w-3.5 h-3.5'
  return (
    <div className="flex gap-0.5">
      {[1, 2, 3, 4, 5].map((s) => (
        <FiStar key={s} className={`${cls} ${s <= rating ? 'fill-amber-400 text-amber-400' : 'text-stone-300 dark:text-stone-600'}`} />
      ))}
    </div>
  )
}

function Modal({ review, onClose }) {
  return (
    <motion.div
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4" onClick={onClose}
    >
      <div className="absolute inset-0 bg-black/30 backdrop-blur-sm" />
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 8 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 8 }}
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-lg max-h-[75vh] overflow-y-auto rounded-xl p-6 bg-white dark:bg-dark-surface-raised border border-stone-200/50 dark:border-dark-border shadow-xl"
      >
        <button onClick={onClose} className="absolute top-4 right-4 p-1.5 rounded-lg bg-stone-100 dark:bg-dark-surface-muted text-stone-400 hover:text-stone-600 dark:hover:text-stone-300 cursor-pointer transition-colors">
          <FiX className="w-4 h-4" />
        </button>
        <div className="flex items-start gap-3 mb-4 pr-8">
          <div className="w-11 h-11 rounded-full bg-stone-100 dark:bg-dark-surface-muted flex items-center justify-center shrink-0">
            <FiUser className="w-5 h-5 text-stone-400" />
          </div>
          <div>
            <p className="text-base font-semibold text-stone-800 dark:text-stone-100">{review.author_name}</p>
            <p className="text-xs text-stone-400 mt-0.5">{timeAgo(review.published_at)}</p>
            <div className="mt-1.5"><Stars rating={review.rating} size="lg" /></div>
          </div>
        </div>
        <p className="text-sm text-stone-600 dark:text-stone-300 leading-relaxed whitespace-pre-wrap">{review.content}</p>
        <div className="flex items-center justify-between mt-5 pt-4 border-t border-stone-100 dark:border-dark-border">
          {review.review_count_by_user != null && <span className="text-xs text-stone-400">{review.review_count_by_user.toLocaleString()} reviews</span>}
          {review.url && (
            <a href={review.url} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 text-xs font-medium text-primary hover:text-primary-dark ml-auto">
              Google <FiExternalLink className="w-3.5 h-3.5" />
            </a>
          )}
        </div>
      </motion.div>
    </motion.div>
  )
}

export default function ReviewCard({ review, index }) {
  const [open, setOpen] = useState(false)
  return (
    <>
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -8 }}
        transition={{ duration: 0.2, delay: Math.min(index * 0.03, 0.3) }}
        whileHover={{ rotateX: -1.5, rotateY: 2, scale: 1.015, transition: { duration: 0.2 } }}
        style={{ transformPerspective: 600, transformStyle: 'preserve-3d' }}
        className="h-48 flex flex-col rounded-xl p-4 border bg-white dark:bg-dark-surface-raised border-stone-200/50 dark:border-dark-border shadow-sm hover:shadow-md hover:border-stone-300/60 dark:hover:border-dark-border transition-all duration-200"
      >
        <div className="flex items-start justify-between mb-2.5">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-full bg-stone-100 dark:bg-dark-surface-muted flex items-center justify-center shrink-0">
              <FiUser className="w-4 h-4 text-stone-400" />
            </div>
            <div>
              <p className="text-sm font-semibold text-stone-700 dark:text-stone-200 leading-tight">{review.author_name}</p>
              <p className="text-xs text-stone-400">{timeAgo(review.published_at)}</p>
            </div>
          </div>
          <Stars rating={review.rating} />
        </div>
        <p className="text-sm text-stone-500 dark:text-stone-400 leading-relaxed flex-1 overflow-hidden line-clamp-3">{review.content || 'No text'}</p>
        <div className="flex justify-end pt-2.5 mt-auto border-t border-stone-100 dark:border-dark-border">
          <button onClick={() => setOpen(true)} className="flex items-center gap-1.5 text-xs font-medium text-primary hover:text-primary-dark cursor-pointer transition-colors">
            <FiEye className="w-3.5 h-3.5" /> View
          </button>
        </div>
      </motion.div>
      <AnimatePresence>{open && <Modal review={review} onClose={() => setOpen(false)} />}</AnimatePresence>
    </>
  )
}
