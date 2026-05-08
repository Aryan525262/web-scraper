import { Link } from 'react-router-dom'

const NotFound = () => (
  <main className="page-shell status-page">
    <h1>Page Not Found</h1>
    <p>The route you are looking for does not exist.</p>
    <Link to="/" className="primary-button">
      Go home
    </Link>
  </main>
)

export default NotFound
