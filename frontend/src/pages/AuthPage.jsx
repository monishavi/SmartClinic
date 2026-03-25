import { useState } from 'react'
import { loginUser, registerUser } from '../lib/api'

const roles = ['PATIENT', 'DOCTOR', 'ADMIN']

function getInitialRegisterState() {
  return {
    fullName: '',
    username: '',
    password: '',
    role: 'PATIENT',
  }
}

function getInitialLoginState() {
  return {
    username: '',
    password: '',
  }
}

function AuthPage({ renderIcon, onAuthenticated }) {
  const [mode, setMode] = useState('register')
  const [registerState, setRegisterState] = useState(getInitialRegisterState)
  const [loginState, setLoginState] = useState(getInitialLoginState)
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState('')

  const handleRegisterChange = (event) => {
    const { name, value } = event.target
    setRegisterState((current) => ({ ...current, [name]: value }))
  }

  const handleLoginChange = (event) => {
    const { name, value } = event.target
    setLoginState((current) => ({ ...current, [name]: value }))
  }

  const handleRegisterSubmit = async (event) => {
    event.preventDefault()

    try {
      setSubmitting(true)
      setError('')
      const user = await registerUser(registerState)
      onAuthenticated(user)
      setRegisterState(getInitialRegisterState())
    } catch (requestError) {
      setError(requestError.message)
    } finally {
      setSubmitting(false)
    }
  }

  const handleLoginSubmit = async (event) => {
    event.preventDefault()

    try {
      setSubmitting(true)
      setError('')
      const user = await loginUser(loginState)
      onAuthenticated(user)
      setLoginState(getInitialLoginState())
    } catch (requestError) {
      setError(requestError.message)
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <section className="auth-page">
      <div className="auth-card">
        <div className="auth-card__top" />

        <div className="auth-card__icon">{renderIcon('heart')}</div>

        <div className="auth-card__intro">
          <h1>{mode === 'register' ? 'Create Account' : 'Welcome Back'}</h1>
          <p>
            {mode === 'register'
              ? 'Start your digital healthcare journey today.'
              : 'Log in to manage appointments and your clinic access.'}
          </p>
        </div>

        {error ? <div className="feedback-banner feedback-banner--error">{error}</div> : null}

        {mode === 'register' ? (
          <form className="auth-form" onSubmit={handleRegisterSubmit}>
            <label className="field field--full">
              <span>Full Name</span>
              <div className="input-shell">
                <span className="input-shell__icon">{renderIcon('mail')}</span>
                <input
                  name="fullName"
                  value={registerState.fullName}
                  onChange={handleRegisterChange}
                  placeholder="Enter your full name"
                  required
                />
              </div>
            </label>

            <label className="field field--full">
              <span>Username</span>
              <div className="input-shell">
                <span className="input-shell__icon">{renderIcon('profile')}</span>
                <input
                  name="username"
                  value={registerState.username}
                  onChange={handleRegisterChange}
                  placeholder="Choose a username"
                  required
                />
              </div>
            </label>

            <label className="field field--full">
              <span>Password</span>
              <div className="input-shell">
                <span className="input-shell__icon">{renderIcon('lock')}</span>
                <input
                  name="password"
                  type="password"
                  value={registerState.password}
                  onChange={handleRegisterChange}
                  placeholder="Create a password"
                  required
                />
              </div>
            </label>

            <label className="field field--full">
              <span>Role</span>
              <div className="role-picker">
                {roles.map((role) => (
                  <button
                    key={role}
                    className={`role-chip${registerState.role === role ? ' role-chip--active' : ''}`}
                    type="button"
                    onClick={() => setRegisterState((current) => ({ ...current, role }))}
                  >
                    {role.toLowerCase()}
                  </button>
                ))}
              </div>
            </label>

            <button className="cta-button cta-button--primary auth-submit" type="submit" disabled={submitting}>
              {submitting ? 'Registering...' : 'Register'}
            </button>
          </form>
        ) : (
          <form className="auth-form" onSubmit={handleLoginSubmit}>
            <label className="field field--full">
              <span>Username</span>
              <div className="input-shell">
                <span className="input-shell__icon">{renderIcon('profile')}</span>
                <input
                  name="username"
                  value={loginState.username}
                  onChange={handleLoginChange}
                  placeholder="Enter your username"
                  required
                />
              </div>
            </label>

            <label className="field field--full">
              <span>Password</span>
              <div className="input-shell">
                <span className="input-shell__icon">{renderIcon('lock')}</span>
                <input
                  name="password"
                  type="password"
                  value={loginState.password}
                  onChange={handleLoginChange}
                  placeholder="Enter your password"
                  required
                />
              </div>
            </label>

            <button className="cta-button cta-button--primary auth-submit" type="submit" disabled={submitting}>
              {submitting ? 'Logging in...' : 'Login'}
            </button>
          </form>
        )}

        <p className="auth-switch">
          {mode === 'register' ? 'Already have an account?' : 'New to Smart Clinic?'}{' '}
          <button type="button" onClick={() => setMode(mode === 'register' ? 'login' : 'register')}>
            {mode === 'register' ? 'Login' : 'Create account'}
          </button>
        </p>
      </div>
    </section>
  )
}

export default AuthPage
