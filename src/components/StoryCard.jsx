const StoryCard = ({ story, onToggleBookmark, disabled }) => {
  return (
    <article className="story-card">
      <div className="story-header">
        <div>
          <a href={story.url} target="_blank" rel="noreferrer">
            {story.title}
          </a>
          <p className="story-meta">
            {story.points} points · {story.author} · {story.postedAt}
          </p>
        </div>
        {onToggleBookmark ? (
          <button
            type="button"
            className={story.bookmarked ? 'bookmark active' : 'bookmark'}
            onClick={() => onToggleBookmark(story._id)}
            disabled={disabled}
          >
            {story.bookmarked ? 'Bookmarked' : 'Bookmark'}
          </button>
        ) : null}
      </div>
    </article>
  )
}

export default StoryCard
