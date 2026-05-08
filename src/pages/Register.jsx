import { useState } from 'react'
import { useAuth } from '../context/AuthContext.jsx'
import { useNavigate, Link } from 'react-router-dom'

const Register = () => {
  const { register } = useAuth()
  const navigate = useNavigate()
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')

  const handleSubmit = async (event) => {
    event.preventDefault()
    setError('')

    try {
      await register({ username, password })
      navigate('/')
    } catch (err) {
      setError(err.message)
    }
  }

  return (
    <main className="page-shell auth-page">
      <section className="page-header">
        <h1>Register</h1>
        <p>Create an account to save bookmarks from Hacker News stories.</p>
      </section>

      <form className="auth-form" onSubmit={handleSubmit}>
        {error ? <div className="alert">{error}</div> : null}
        <label>
          Username
          <input
            type="text"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            required
          />
        </label>
        <label>
          Password
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </label>
        <button type="submit">Register</button>
      </form>

      <p className="auth-note">
        Already have an account? <Link to="/login">Login</Link>
      </p>
    </main>
  )
}

export default Register
