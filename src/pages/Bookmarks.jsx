import { useEffect, useState } from 'react'
import { useAuth } from '../context/AuthContext.jsx'
import StoryCard from '../components/StoryCard.jsx'

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000'

const Bookmarks = () => {
  const { token, authFetch } = useAuth()
  const [stories, setStories] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const loadBookmarks = async () => {
    setLoading(true)
    setError('')

    try {
      const response = await fetch(`${API_URL}/api/stories?page=1&limit=50`, {
        headers: { Authorization: `Bearer ${token}` },
      })
      const data = await response.json()
      if (!response.ok) {
        throw new Error(data.message || 'Could not load bookmarks')
      }
      setStories(data.stories.filter((story) => story.bookmarked))
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadBookmarks()
  }, [token])

  const handleBookmark = async (storyId) => {
    try {
      const response = await authFetch(`/api/stories/${storyId}/bookmark`, {
        method: 'POST',
      })
      const data = await response.json()
      if (!response.ok) {
        throw new Error(data.message || 'Bookmark update failed')
      }
      setStories((current) => current.filter((story) => story._id !== storyId))
    } catch (err) {
      setError(err.message)
    }
  }

  return (
    <main className="page-shell">
      <section className="page-header">
        <h1>Your Bookmarks</h1>
        <p>Keep track of the stories you saved from Hacker News.</p>
      </section>

      {error ? <div className="alert">{error}</div> : null}
      {loading ? <div className="status">Loading bookmarks…</div> : null}

      {stories.length === 0 && !loading ? (
        <div className="status">No bookmarks yet. Add some from the stories list.</div>
      ) : null}

      <div className="story-grid">
        {stories.map((story) => (
          <StoryCard
            key={story._id}
            story={story}
            onToggleBookmark={handleBookmark}
          />
        ))}
      </div>
    </main>
  )
}

export default Bookmarks
