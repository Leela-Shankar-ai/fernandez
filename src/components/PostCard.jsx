import { forwardRef } from 'react'
import { motion } from 'framer-motion'
import { FaYoutube, FaInstagram, FaFacebookF } from 'react-icons/fa'
import { FiClock, FiExternalLink } from 'react-icons/fi'

const meta = {
  youtube: { icon: FaYoutube, color: 'text-red-500', bg: 'bg-red-50 dark:bg-red-950/25' },
  instagram: { icon: FaInstagram, color: 'text-pink-500', bg: 'bg-pink-50 dark:bg-pink-950/25' },
  facebook: { icon: FaFacebookF, color: 'text-blue-500', bg: 'bg-blue-50 dark:bg-blue-950/25' },
}

function timeAgo(d) {
  const h = Math.floor((Date.now() - new Date(d)) / 3600000)
  if (h < 1) return 'Now'
  if (h < 24) return `${h}h`
  const days = Math.floor(h / 24)
  return days < 30 ? `${days}d` : `${Math.floor(days / 30)}mo`
}

const PostCard = forwardRef(function PostCard({ post, isSelected, onClick, index }, ref) {
  const m = meta[post.platform] || { icon: null, color: '', bg: 'bg-stone-50 dark:bg-stone-900/20' }
  const Icon = m.icon

  const handleRedirect = (e) => {
    e.stopPropagation()
    if (post.post_url) window.open(post.post_url, '_blank', 'noopener,noreferrer')
  }

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{ duration: 0.2, delay: Math.min(index * 0.03, 0.3) }}
      whileHover={{
        rotateX: -1.5,
        rotateY: 2,
        scale: 1.015,
        transition: { duration: 0.2 },
      }}
      style={{ transformPerspective: 600, transformStyle: 'preserve-3d' }}
      onClick={onClick}
      className={`rounded-xl cursor-pointer border transition-all duration-300 overflow-hidden
        ${isSelected
          ? 'border-primary/40 dark:border-primary/30 shadow-lg shadow-primary/10 bg-surface-warm dark:bg-dark-surface-raised ring-2 ring-primary/15'
          : 'border-stone-200/50 dark:border-dark-border bg-white dark:bg-dark-surface-raised shadow-sm hover:shadow-md hover:border-stone-300/60 dark:hover:border-dark-border'
        }`}
    >
      {post.media_url && (
        <div className="h-36 overflow-hidden bg-stone-100 dark:bg-dark-surface-muted">
          <img
            src={post.media_url}
            alt=""
            className="w-full h-full object-cover"
            loading="lazy"
            onError={(e) => { e.target.parentElement.style.display = 'none' }}
          />
        </div>
      )}
      <div className="p-4">
        <div className="flex items-center justify-between mb-2.5">
          <div className={`flex items-center gap-1.5 px-2 py-0.5 rounded text-xs font-medium ${m.bg}`}>
            {Icon && <Icon className={`w-3 h-3 ${m.color}`} />}
            <span className="text-stone-600 dark:text-stone-300 capitalize">{post.platform}</span>
          </div>
          <span className="flex items-center gap-1 text-xs text-stone-400 dark:text-stone-500">
            <FiClock className="w-3 h-3" />
            {timeAgo(post.published_at)}
          </span>
        </div>
        <p className="text-sm text-stone-600 dark:text-stone-300 leading-relaxed line-clamp-3 mb-3">
          {post.content}
        </p>
        {post.post_url && (
          <div className="flex justify-end pt-2.5 border-t border-stone-100 dark:border-dark-border">
            <button
              onClick={handleRedirect}
              className="flex items-center gap-1.5 text-xs font-medium text-primary hover:text-primary-dark cursor-pointer transition-colors"
            >
              <FiExternalLink className="w-3.5 h-3.5" />
              View Post
            </button>
          </div>
        )}
      </div>
    </motion.div>
  )
})

export default PostCard
