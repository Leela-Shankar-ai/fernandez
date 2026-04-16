import { motion, AnimatePresence } from 'framer-motion'
import { FiUser, FiMessageCircle, FiInbox, FiArrowLeft, FiRefreshCw } from 'react-icons/fi'

function formatDate(d) {
  return new Date(d).toLocaleDateString('en-US', { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' })
}

export default function CommentPanel({ comments, loading, selectedPostId, onCommentClick, onReset }) {
  const title = selectedPostId ? `Comments for Post #${selectedPostId}` : 'All Comments'

  return (
    <div className="flex flex-col h-full">
      {/* Header */}
      <div className="flex items-center gap-2.5 px-5 py-3.5 border-b border-stone-200/50 dark:border-dark-border shrink-0">
        <FiMessageCircle className="w-4.5 h-4.5 text-stone-400 dark:text-stone-500" />
        <h3 className="text-sm font-semibold text-stone-700 dark:text-stone-200">{title}</h3>
        {!loading && (
          <span className="text-xs font-medium bg-stone-100 dark:bg-dark-surface-muted text-stone-500 dark:text-stone-400 px-2 py-0.5 rounded-full tabular-nums">
            {comments.length}
          </span>
        )}
        <div className="ml-auto">
          {selectedPostId && (
            <motion.button
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              whileHover={{ rotate: 90 }}
              whileTap={{ scale: 0.9 }}
              onClick={onReset}
              title="Show all comments"
              className="p-1.5 rounded-lg cursor-pointer text-stone-400 hover:text-primary hover:bg-primary/5 dark:hover:bg-primary/10 transition-colors"
            >
              <FiRefreshCw className="w-4 h-4" />
            </motion.button>
          )}
        </div>
      </div>

      {/* Hint */}
      {!selectedPostId && !loading && comments.length > 0 && (
        <div className="px-5 py-2.5 border-b border-stone-100 dark:border-dark-border bg-surface-warm/50 dark:bg-dark-surface-muted/30">
          <p className="text-xs text-stone-400 dark:text-stone-500 flex items-center gap-1.5">
            <FiArrowLeft className="w-3.5 h-3.5" /> Click a comment to jump to its post
          </p>
        </div>
      )}

      {/* Comments list */}
      <div className="flex-1 overflow-y-auto">
        {loading ? (
          <div className="flex justify-center py-16">
            <div className="w-6 h-6 border-2 border-primary/20 border-t-primary rounded-full animate-spin" />
          </div>
        ) : comments.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-16 gap-3">
            <FiInbox className="w-10 h-10 text-stone-200 dark:text-stone-700" />
            <p className="text-sm text-stone-400 dark:text-stone-500">
              {selectedPostId ? 'No comments on this post' : 'No comments yet'}
            </p>
          </div>
        ) : (
          <div className="p-3 space-y-0.5">
            <AnimatePresence mode="popLayout">
              {comments.map((c, i) => (
                <motion.div
                  key={c.id}
                  layout
                  initial={{ opacity: 0, x: 10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -10 }}
                  transition={{ duration: 0.2, delay: Math.min(i * 0.03, 0.25) }}
                  onClick={() => onCommentClick && c.post_id && onCommentClick(c.post_id)}
                  className={`flex gap-3 p-3.5 rounded-lg transition-colors
                    ${c.post_id && onCommentClick
                      ? 'cursor-pointer hover:bg-primary/5 dark:hover:bg-primary/5 active:bg-primary/10'
                      : 'hover:bg-stone-50 dark:hover:bg-dark-surface-muted/50'
                    }`}
                >
                  <div className="shrink-0 w-8 h-8 rounded-full bg-gradient-to-br from-primary/10 to-amber-100 dark:from-primary/15 dark:to-amber-900/10 flex items-center justify-center mt-0.5">
                    <FiUser className="w-3.5 h-3.5 text-primary/70 dark:text-amber-400/70" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-baseline gap-2 mb-1">
                      <span className="text-sm font-semibold text-stone-700 dark:text-stone-200 truncate">
                        {c.author_name}
                      </span>
                      <span className="text-xs text-stone-400 dark:text-stone-500 shrink-0">
                        {formatDate(c.created_at)}
                      </span>
                    </div>
                    <p className="text-sm text-stone-500 dark:text-stone-400 leading-relaxed">
                      {c.content}
                    </p>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        )}
      </div>
    </div>
  )
}
