import { useEffect, useState } from 'react'
import HomePage from './pages/HomePage'
import AppointmentPage from './pages/AppointmentPage'
import AuthPage from './pages/AuthPage'
import './App.css'

const navItems = [
  { id: 'home', label: 'Home', icon: 'home' },
  { id: 'appointments', label: 'Appointments', icon: 'calendar' },
  { id: 'records', label: 'Health Records', icon: 'records' },
  { id: 'dashboard', label: 'Dashboard', icon: 'dashboard' },
  { id: 'profile', label: 'Profile', icon: 'profile' },
]

const pageContent = {
  records: {
    badge: 'Secure Records',
    title: 'Patient History At A Glance',
    description:
      'Review diagnoses, prescriptions, lab notes, and visit summaries with a secure digital record system.',
    stats: [
      { value: '1.2k', label: 'records synced' },
      { value: '128-bit', label: 'data encryption' },
      { value: '24h', label: 'backup interval' },
    ],
  },
  dashboard: {
    badge: 'Operations Dashboard',
    title: 'See Clinic Performance Live',
    description:
      'Track queue times, patient load, staff activity, and service metrics with one operational dashboard.',
    stats: [
      { value: '12m', label: 'avg wait time' },
      { value: '248', label: 'today visits' },
      { value: '8', label: 'active departments' },
    ],
  },
  profile: {
    badge: 'Account Access',
    title: 'Role-Aware Clinic Access',
    description:
      'Patient, doctor, and admin accounts are now supported and ready to connect with the full auth flow.',
    stats: [
      { value: '3', label: 'supported roles' },
      { value: '1', label: 'active session' },
      { value: '100%', label: 'backend connected' },
    ],
  },
}

function Icon({ name }) {
  const icons = {
    heart: (
      <path
        d="M12 21s-6.25-3.8-9.17-7.24A5.53 5.53 0 0 1 2 10.22C2 7.34 4.25 5 7.04 5c1.81 0 3.32.92 4.04 2.3C11.8 5.92 13.31 5 15.12 5 17.91 5 20 7.34 20 10.22a5.52 5.52 0 0 1-1 3.54C16.25 17.2 10 21 10 21h2Z"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    ),
    home: (
      <path
        d="M4 10.5 12 4l8 6.5V20a1 1 0 0 1-1 1h-4.5v-6h-5v6H5a1 1 0 0 1-1-1v-9.5Z"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    ),
    calendar: (
      <>
        <rect x="3.5" y="5.5" width="17" height="15" rx="2.5" fill="none" stroke="currentColor" strokeWidth="1.8" />
        <path d="M7 3.8v3.4M17 3.8v3.4M3.5 9.5h17" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      </>
    ),
    records: (
      <>
        <path
          d="M7 3.5h7l4 4V20a1 1 0 0 1-1 1H7a2 2 0 0 1-2-2V5.5a2 2 0 0 1 2-2Z"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
        <path d="M14 3.5v4h4M8.5 12h6M8.5 16h4.5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      </>
    ),
    dashboard: (
      <>
        <rect x="4" y="4" width="6" height="6" rx="1.5" fill="none" stroke="currentColor" strokeWidth="1.8" />
        <rect x="14" y="4" width="6" height="10" rx="1.5" fill="none" stroke="currentColor" strokeWidth="1.8" />
        <rect x="4" y="14" width="6" height="6" rx="1.5" fill="none" stroke="currentColor" strokeWidth="1.8" />
        <rect x="14" y="18" width="6" height="2" rx="1" fill="none" stroke="currentColor" strokeWidth="1.8" />
      </>
    ),
    profile: (
      <>
        <path d="M12 11a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7Z" fill="none" stroke="currentColor" strokeWidth="1.8" />
        <path d="M5 20a7 7 0 0 1 14 0" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      </>
    ),
    panel: (
      <>
        <rect x="4" y="5" width="16" height="14" rx="2.5" fill="none" stroke="currentColor" strokeWidth="1.8" />
        <path d="M10 5v14" fill="none" stroke="currentColor" strokeWidth="1.8" />
      </>
    ),
    arrow: (
      <path d="M5 12h14M13 6l6 6-6 6" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    ),
    search: (
      <>
        <circle cx="11" cy="11" r="6.5" fill="none" stroke="currentColor" strokeWidth="1.8" />
        <path d="m16 16 4 4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      </>
    ),
    pin: (
      <>
        <path
          d="M12 20s5-5.24 5-9a5 5 0 1 0-10 0c0 3.76 5 9 5 9Z"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
        <circle cx="12" cy="11" r="1.9" fill="none" stroke="currentColor" strokeWidth="1.6" />
      </>
    ),
    activity: <path d="M3 13h4l2.2-6 3.4 11 2.5-7H21" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />,
    shield: (
      <>
        <path d="M12 3.8 18 6v4.8c0 3.7-2.6 6.9-6 7.8-3.4-.9-6-4.1-6-7.8V6l6-2.2Z" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
        <path d="M10.2 11.9 11.5 13l2.8-3.2" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      </>
    ),
    refresh: (
      <path
        d="M20 11a8 8 0 1 0 1 4m-1-10v5h-5"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    ),
    close: (
      <path
        d="m6 6 12 12M18 6 6 18"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    ),
    logout: (
      <>
        <path d="M10 17v2a2 2 0 0 0 2 2h6" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
        <path d="M20 12H9m7-4 4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      </>
    ),
    mail: (
      <>
        <path d="M4 7.5 12 13l8-5.5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        <rect x="3" y="6" width="18" height="12" rx="2.5" fill="none" stroke="currentColor" strokeWidth="1.8" />
      </>
    ),
    lock: (
      <>
        <rect x="5" y="11" width="14" height="10" rx="2.5" fill="none" stroke="currentColor" strokeWidth="1.8" />
        <path d="M8 11V8.5a4 4 0 1 1 8 0V11" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      </>
    ),
    sun: (
      <>
        <circle cx="12" cy="12" r="3.2" fill="none" stroke="currentColor" strokeWidth="1.8" />
        <path
          d="M12 2.8v2.1M12 19.1v2.1M21.2 12h-2.1M4.9 12H2.8M18.5 5.5l-1.5 1.5M7 17l-1.5 1.5M18.5 18.5 17 17M7 7 5.5 5.5"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
      </>
    ),
    moon: (
      <path
        d="M19 14.5A7.5 7.5 0 0 1 9.5 5a8 8 0 1 0 9.5 9.5Z"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    ),
  }

  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      {icons[name]}
    </svg>
  )
}

function Brand() {
  return (
    <div className="brand">
      <span className="brand-mark">
        <Icon name="heart" />
      </span>
      <span>Smart Clinic</span>
    </div>
  )
}

function FeaturePage({ activePage }) {
  const page = pageContent[activePage]

  return (
    <section className="page-card">
      <div className="page-hero">
        <span className="eyebrow">{page.badge}</span>
        <h1>{page.title}</h1>
        <p>{page.description}</p>
      </div>

      <div className="page-stat-grid">
        {page.stats.map((stat) => (
          <article className="mini-stat-card" key={stat.label}>
            <strong>{stat.value}</strong>
            <span>{stat.label}</span>
          </article>
        ))}
      </div>
    </section>
  )
}

function getInitialUser() {
  const storedUser = localStorage.getItem('smart-clinic-user')
  return storedUser ? JSON.parse(storedUser) : null
}

function App() {
  const [activePage, setActivePage] = useState('home')
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [theme, setTheme] = useState(() => localStorage.getItem('smart-clinic-theme') ?? 'light')
  const [currentUser, setCurrentUser] = useState(getInitialUser)

  const currentNav = navItems.find((item) => item.id === activePage) ?? navItems[0]

  const handleNavigate = (pageId) => {
    if (!currentUser && pageId !== 'home') {
      setActivePage('auth')
      setSidebarOpen(false)
      return
    }

    setActivePage(pageId)
    setSidebarOpen(false)
  }

  useEffect(() => {
    document.body.dataset.theme = theme
    localStorage.setItem('smart-clinic-theme', theme)
  }, [theme])

  useEffect(() => {
    if (currentUser) {
      localStorage.setItem('smart-clinic-user', JSON.stringify(currentUser))
    } else {
      localStorage.removeItem('smart-clinic-user')
    }
  }, [currentUser])

  const handleThemeToggle = () => {
    setTheme((currentTheme) => (currentTheme === 'light' ? 'dark' : 'light'))
  }

  const handleAuthenticated = (user) => {
    setCurrentUser({
      ...user,
      role: user.role,
      name: user.fullName,
    })
    setActivePage('appointments')
  }

  const handleLogout = () => {
    setCurrentUser(null)
    setActivePage('auth')
  }

  return (
    <div className="app-shell">
      <aside className={`sidebar${sidebarOpen ? ' sidebar--open' : ''}`}>
        <div className="sidebar__top">
          <Brand />
        </div>

        <nav className="sidebar__nav" aria-label="Primary">
          {navItems.map((item) => (
            <button
              key={item.id}
              className={`nav-link${activePage === item.id ? ' nav-link--active' : ''}`}
              type="button"
              onClick={() => handleNavigate(item.id)}
            >
              <span className="nav-link__icon">
                <Icon name={item.icon} />
              </span>
              <span>{item.label}</span>
            </button>
          ))}
        </nav>

        <div className="sidebar__footer">
          <div className="sidebar__controls">
            <button
              className="theme-toggle"
              type="button"
              aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
              title={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
              onClick={handleThemeToggle}
            >
              <Icon name={theme === 'light' ? 'moon' : 'sun'} />
            </button>
            {currentUser ? (
              <button className="logout-toggle" type="button" aria-label="Log out" onClick={handleLogout}>
                <Icon name="logout" />
              </button>
            ) : null}
          </div>

          <button
            className="login-button"
            type="button"
            onClick={() => handleNavigate(currentUser ? 'appointments' : 'auth')}
          >
            {currentUser ? 'Book Appointment' : 'Login / Register'}
          </button>

          <div className="user-card">
            <div className="user-card__avatar" aria-hidden="true">
              {(currentUser?.name ?? 'Guest User')
                .split(' ')
                .slice(0, 2)
                .map((part) => part[0])
                .join('')}
            </div>
            <div>
              <strong>{currentUser?.name ?? 'Guest User'}</strong>
              <span>{currentUser?.role?.toLowerCase() ?? 'not signed in'}</span>
            </div>
          </div>
        </div>
      </aside>

      <main className="main-panel">
        <header className="topbar">
          <button
            className="panel-toggle"
            type="button"
            aria-label="Toggle sidebar"
            onClick={() => setSidebarOpen((open) => !open)}
          >
            <Icon name="panel" />
          </button>
          <div className="topbar__title">
            <Brand />
            <span>{activePage === 'auth' ? 'Authentication' : currentNav.label}</span>
          </div>
        </header>

        {activePage === 'home' ? (
          <HomePage renderIcon={(name) => <Icon name={name} />} onNavigate={handleNavigate} />
        ) : activePage === 'appointments' ? (
          <AppointmentPage user={currentUser} renderIcon={(name) => <Icon name={name} />} />
        ) : activePage === 'auth' || !currentUser ? (
          <AuthPage renderIcon={(name) => <Icon name={name} />} onAuthenticated={handleAuthenticated} />
        ) : (
          <FeaturePage activePage={activePage} />
        )}
      </main>
    </div>
  )
}

export default App
