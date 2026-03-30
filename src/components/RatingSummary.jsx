import { motion } from 'framer-motion'
import { FiStar } from 'react-icons/fi'

export default function RatingSummary({ reviews }) {
  const ratingCounts = { 5: 0, 4: 0, 3: 0, 2: 0, 1: 0 }
  let total = 0
  let sum = 0

  for (const r of reviews) {
    if (r.rating >= 1 && r.rating <= 5) {
      ratingCounts[r.rating]++
      total++
      sum += r.rating
    }
  }

  const avg = total > 0 ? (sum / total).toFixed(1) : '0'
  const maxCount = Math.max(...Object.values(ratingCounts), 1)

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      className="rounded-xl border border-stone-200/50 dark:border-dark-border bg-white dark:bg-dark-surface-raised p-5 mb-5"
    >
      <div className="flex items-center gap-5">
        {/* Average */}
        <div className="text-center pr-5 border-r border-stone-200/50 dark:border-dark-border">
          <p className="text-3xl font-bold text-stone-800 dark:text-stone-100">{avg}</p>
          <div className="flex gap-0.5 justify-center mt-1">
            {[1, 2, 3, 4, 5].map((s) => (
              <FiStar
                key={s}
                className={`w-4 h-4 ${s <= Math.round(Number(avg)) ? 'fill-amber-400 text-amber-400' : 'text-stone-300 dark:text-stone-600'}`}
              />
            ))}
          </div>
          <p className="text-xs text-stone-400 mt-1">{total} reviews</p>
        </div>

        {/* Breakdown bars */}
        <div className="flex-1 space-y-1.5">
          {[5, 4, 3, 2, 1].map((star) => (
            <div key={star} className="flex items-center gap-2.5">
              <span className="text-xs font-medium text-stone-500 dark:text-stone-400 w-4 text-right">{star}</span>
              <FiStar className="w-3.5 h-3.5 fill-amber-400 text-amber-400 shrink-0" />
              <div className="flex-1 h-2 rounded-full bg-stone-100 dark:bg-dark-surface-muted overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${(ratingCounts[star] / maxCount) * 100}%` }}
                  transition={{ duration: 0.5, delay: (5 - star) * 0.08 }}
                  className="h-full rounded-full bg-amber-400"
                />
              </div>
              <span className="text-xs text-stone-400 tabular-nums w-7 text-right">{ratingCounts[star]}</span>
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  )
}
