import { useState, useEffect, useCallback, useRef, useMemo } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import Header from '../components/Header'
import PlatformTabs from '../components/PlatformTabs'
import PostCard from '../components/PostCard'
import ReviewCard from '../components/ReviewCard'
import RatingSummary from '../components/RatingSummary'
import CommentPanel from '../components/CommentPanel'
import { fetchPosts, fetchAllComments, fetchComments, fetchGmbReviews } from '../data/api'

export default function Dashboard() {
  const [platform, setPlatform] = useState('all')
  const [posts, setPosts] = useState([])
  const [reviews, setReviews] = useState([])
  const [counts, setCounts] = useState({ all: 0, youtube: 0, instagram: 0, facebook: 0, gmb: 0 })
  const [loadingPosts, setLoadingPosts] = useState(true)
  const [loadingReviews, setLoadingReviews] = useState(true)

  const [comments, setComments] = useState([])
  const [loadingComments, setLoadingComments] = useState(true)
  const [selectedPostId, setSelectedPostId] = useState(null)

  const postRefs = useRef({})

  const loadPosts = useCallback((p) => {
    setLoadingPosts(true)
    fetchPosts(p)
      .then((data) => {
        const sorted = [...data].sort((a, b) => new Date(b.published_at) - new Date(a.published_at))
        setPosts(sorted)
        setLoadingPosts(false)
      })
      .catch(() => setLoadingPosts(false))
  }, [])

  useEffect(() => {
    if (platform !== 'gmb') loadPosts(platform)
  }, [platform, loadPosts])

  useEffect(() => {
    ['all', 'youtube', 'instagram', 'facebook'].forEach((p) => {
      fetchPosts(p)
        .then((data) => setCounts((prev) => ({ ...prev, [p]: data.length })))
        .catch(() => {})
    })
    fetchGmbReviews()
      .then((data) => {
        setReviews(data)
        setCounts((prev) => ({ ...prev, gmb: data.length }))
        setLoadingReviews(false)
      })
      .catch(() => setLoadingReviews(false))

    loadAllComments()
  }, [])

  const [allComments, setAllComments] = useState([])

  async function loadAllComments() {
    setLoadingComments(true)
    try {
      const data = await fetchAllComments()
      const sorted = data.sort((a, b) => new Date(b.created_at) - new Date(a.created_at))
      setAllComments(sorted)
      setComments(sorted)
    } catch { /* empty */ }
    setLoadingComments(false)
  }

  // Build a set of visible post IDs for the current platform
  const visiblePostIds = useMemo(() => new Set(posts.map((p) => p.id)), [posts])

  useEffect(() => {
    if (selectedPostId) {
      setComments(allComments.filter((c) => c.post_id === selectedPostId))
    } else if (platform === 'all') {
      setComments(allComments)
    } else {
      setComments(allComments.filter((c) => visiblePostIds.has(c.post_id)))
    }
  }, [selectedPostId, allComments, platform, visiblePostIds])

  const handlePostClick = (postId) => {
    setSelectedPostId(selectedPostId === postId ? null : postId)
  }

  const handleCommentClick = (postId) => {
    setSelectedPostId(postId)
    const el = postRefs.current[postId]
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'center' })
    }
  }

  const handlePlatformChange = (key) => {
    setPlatform(key)
    setSelectedPostId(null)
  }

  const isGmb = platform === 'gmb'
  const loading = isGmb ? loadingReviews : loadingPosts

  // Filter out reviews with no text content
  const reviewsWithText = useMemo(
    () => reviews.filter((r) => r.content && r.content.trim().length > 0),
    [reviews]
  )

  return (
    <div className="h-screen flex flex-col bg-surface dark:bg-dark-surface overflow-hidden">
      <Header />

      {/* Tabs */}
      <div className="px-6 py-3 border-b border-stone-200/50 dark:border-dark-border shrink-0">
        <PlatformTabs active={platform} onSelect={handlePlatformChange} counts={counts} />
      </div>

      {/* Two-column body */}
      <div className="flex-1 flex min-h-0">
        {/* LEFT — Posts / Reviews */}
        <div className="w-[55%] flex flex-col min-h-0 border-r border-stone-200/50 dark:border-dark-border">
          <div className="flex items-center gap-2.5 px-5 py-3 border-b border-stone-200/30 dark:border-dark-border shrink-0">
            <div className="w-1 h-5 rounded-full bg-primary" />
            <h2 className="text-sm font-semibold text-stone-700 dark:text-stone-200">
              {isGmb ? 'Google Reviews' : platform === 'all' ? 'All Posts' : `${platform.charAt(0).toUpperCase() + platform.slice(1)} Posts`}
            </h2>
            <span className="text-xs font-medium bg-stone-100 dark:bg-dark-surface-muted text-stone-400 px-2 py-0.5 rounded-full tabular-nums">
              {isGmb ? reviewsWithText.length : posts.length}
            </span>
          </div>

          <div className="flex-1 overflow-y-auto p-5">
            {loading ? (
              <div className="flex justify-center py-16">
                <div className="w-6 h-6 border-2 border-primary/20 border-t-primary rounded-full animate-spin" />
              </div>
            ) : isGmb ? (
              <>
                <RatingSummary reviews={reviews} />
                <motion.div layout className="grid grid-cols-2 gap-3">
                  <AnimatePresence mode="popLayout">
                    {reviewsWithText.map((r, i) => (
                      <ReviewCard key={r.id} review={r} index={i} />
                    ))}
                  </AnimatePresence>
                </motion.div>
              </>
            ) : (
              <motion.div layout className="grid grid-cols-2 gap-3">
                <AnimatePresence mode="popLayout">
                  {posts.map((p, i) => (
                    <PostCard
                      key={p.id}
                      ref={(el) => { postRefs.current[p.id] = el }}
                      post={p}
                      index={i}
                      isSelected={selectedPostId === p.id}
                      onClick={() => handlePostClick(p.id)}
                    />
                  ))}
                </AnimatePresence>
              </motion.div>
            )}
          </div>
        </div>

        {/* RIGHT — Comments */}
        <div className="w-[45%] flex flex-col min-h-0 bg-white/40 dark:bg-dark-surface-raised/20">
          {isGmb ? (
            <div className="flex-1 flex items-center justify-center">
              <p className="text-sm text-stone-400 dark:text-stone-500">Select a platform to view comments</p>
            </div>
          ) : (
            <CommentPanel
              comments={comments}
              loading={loadingComments}
              selectedPostId={selectedPostId}
              onCommentClick={handleCommentClick}
              onReset={() => setSelectedPostId(null)}
            />
          )}
        </div>
      </div>
    </div>
  )
}
