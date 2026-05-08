import { useEffect, useState } from 'react'
import { useAuth } from '../context/AuthContext.jsx'
import StoryCard from '../components/StoryCard.jsx'

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000'

const Home = () => {
  const { token, authFetch } = useAuth()
  const [stories, setStories] = useState([])
  const [page, setPage] = useState(1)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const loadStories = async (currentPage = page) => {
    setLoading(true)
    setError('')

    try {
      const headers = token ? { Authorization: `Bearer ${token}` } : {}
      const response = await fetch(
        `${API_URL}/api/stories?page=${currentPage}&limit=10`,
        { headers }
      )
      const data = await response.json()
      if (!response.ok) {
        throw new Error(data.message || 'Could not load stories')
      }
      setStories(data.stories)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadStories(page)
  }, [page, token])

  const handleBookmark = async (storyId) => {
    try {
      const response = await authFetch(`/api/stories/${storyId}/bookmark`, {
        method: 'POST',
      })
      const data = await response.json()
      if (!response.ok) {
        throw new Error(data.message || 'Bookmark update failed')
      }
      setStories((current) =>
        current.map((story) =>
          story._id === storyId
            ? { ...story, bookmarked: data.bookmarked }
            : story
        )
      )
    } catch (err) {
      setError(err.message)
    }
  }

  const triggerScrape = async () => {
    setLoading(true)
    setError('')

    try {
      const response = await authFetch('/api/scrape', { method: 'POST' })
      const data = await response.json()
      if (!response.ok) {
        throw new Error(data.message || 'Scrape request failed')
      }
      await loadStories(page)
      setError(data.message)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <main className="page-shell">
      <section className="page-header">
        <h1>Hacker News Top Stories</h1>
        <p>Fetch the latest top 10 stories from Hacker News and save bookmarks.</p>
      </section>

      <div className="action-row">
        <button type="button" onClick={triggerScrape} className="primary-button">
          Scrape Now
        </button>
        <span>Page {page}</span>
      </div>

      {error ? <div className="alert">{error}</div> : null}
      {loading ? <div className="status">Loading stories…</div> : null}

      <div className="story-grid">
        {stories.map((story) => (
          <StoryCard
            key={story._id}
            story={story}
            onToggleBookmark={handleBookmark}
          />
        ))}
      </div>

      <div className="pagination">
        <button
          type="button"
          onClick={() => setPage((current) => Math.max(1, current - 1))}
          disabled={page === 1}
        >
          Previous
        </button>
        <span>Page {page}</span>
        <button type="button" onClick={() => setPage((current) => current + 1)}>
          Next
        </button>
      </div>
    </main>
  )
}

export default Home
