import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'

const Navbar = () => {
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  return (
    <header className="navbar">
      <div className="brand">
        <Link to="/">HN Scraper</Link>
      </div>
      <nav>
        <Link to="/">Stories</Link>
        {user ? <Link to="/bookmarks">Bookmarks</Link> : null}
        {user ? (
          <button
            type="button"
            className="link-button"
            onClick={() => {
              logout()
              navigate('/login')
            }}
          >
            Logout
          </button>
        ) : (
          <>
            <Link to="/login">Login</Link>
            <Link to="/register">Register</Link>
          </>
        )}
      </nav>
    </header>
  )
}

export default Navbar
