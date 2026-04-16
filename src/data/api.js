const BASE = 'https://automation.invarianceai.io/webhook'

export async function fetchPosts(platform = 'all') {
  const res = await fetch(
    `${BASE}/064383c8-3b79-4912-861e-f2cdc7febe93/getposts/${platform}`
  )
  if (!res.ok) throw new Error('Failed to fetch posts')
  return res.json()
}

export async function fetchAllComments() {
  const res = await fetch(`${BASE}/getallcomments`)
  if (!res.ok) throw new Error('Failed to fetch comments')
  return res.json()
}

export async function fetchComments(postId) {
  const res = await fetch(
    `${BASE}/6923c2c1-0819-413a-897d-b03e396e8fac/getcomments/${postId}`
  )
  if (!res.ok) throw new Error('Failed to fetch comments')
  return res.json()
}

export async function fetchGmbReviews() {
  const res = await fetch(`${BASE}/gmbreviews`)
  if (!res.ok) throw new Error('Failed to fetch GMB reviews')
  return res.json()
}
