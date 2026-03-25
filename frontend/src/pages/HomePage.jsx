const featureCards = [
  {
    title: 'Smart Booking',
    description: 'AI-powered slot prediction for your convenience.',
    icon: 'calendar',
  },
  {
    title: 'Live Tracking',
    description: 'Real-time queue updates and wait-time estimates.',
    icon: 'activity',
  },
  {
    title: 'Secure Records',
    description: 'Encrypted digital health records accessible anytime.',
    icon: 'shield',
  },
]

const clinics = [
  {
    title: 'City Wellness Center',
    location: 'New York',
    address: '123 Main St',
    theme: 'clinic-image--one',
  },
  {
    title: 'Elite Health Clinic',
    location: 'New York',
    address: '456 Park Ave',
    theme: 'clinic-image--two',
  },
  {
    title: 'Riverside Medical',
    location: 'New Jersey',
    address: '789 River Rd',
    theme: 'clinic-image--three',
  },
]

const specialists = [
  {
    name: 'Dr. Amelia Carter',
    role: 'Cardiologist',
    slot: 'Available at 10:30 AM',
  },
  {
    name: 'Dr. Ethan Morris',
    role: 'Neurologist',
    slot: 'Available at 12:15 PM',
  },
  {
    name: 'Dr. Sophia Lee',
    role: 'Dermatologist',
    slot: 'Available at 3:00 PM',
  },
]

function HomePage({ renderIcon, onNavigate }) {
  return (
    <section className="home-page">
      <div className="hero-banner" aria-hidden="true" />

      <div className="feature-grid">
        {featureCards.map((card) => (
          <article className="info-card" key={card.title}>
            <div className="info-card__icon">
              {renderIcon(card.icon)}
            </div>
            <div>
              <h3>{card.title}</h3>
              <p>{card.description}</p>
            </div>
          </article>
        ))}
      </div>

      <section className="section-block">
        <div className="section-heading">
          <div>
            <h1>Find a Clinic</h1>
            <p>Search by name or location to find the nearest clinic.</p>
          </div>

          <button className="search-shell" type="button" onClick={() => onNavigate('clinics')}>
            <span className="search-shell__icon">
              {renderIcon('search')}
            </span>
            <span>Search clinics...</span>
          </button>
        </div>

        <div className="clinic-grid">
          {clinics.map((clinic) => (
            <article className="clinic-card" key={clinic.title}>
              <div className={`clinic-image ${clinic.theme}`}>
                <span className="clinic-chip">{clinic.location}</span>
                <div className="clinic-image__content">
                  <h3>{clinic.title}</h3>
                </div>
              </div>

              <div className="clinic-card__body">
                <div className="clinic-address">
                  <span className="clinic-address__icon">
                    {renderIcon('pin')}
                  </span>
                  <span>{clinic.address}</span>
                </div>

                <button
                  className="ghost-action"
                  type="button"
                  onClick={() => onNavigate('users')}
                >
                  <span>View Doctors</span>
                  <span className="ghost-action__icon">
                      {renderIcon('arrow')}
                  </span>
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="section-block">
        <div className="section-heading">
          <div>
            <h2>Featured Specialists</h2>
            <p>Consult with our world-class medical professionals.</p>
          </div>

          <button className="link-button" type="button" onClick={() => onNavigate('users')}>
            View All Doctors
          </button>
        </div>

        <div className="specialist-grid">
          {specialists.map((doctor) => (
            <article className="specialist-card" key={doctor.name}>
              <div className="specialist-avatar" aria-hidden="true">
                {doctor.name
                  .split(' ')
                  .slice(0, 2)
                  .map((part) => part[0])
                  .join('')}
              </div>
              <div className="specialist-card__content">
                <h3>{doctor.name}</h3>
                <p>{doctor.role}</p>
                <span>{doctor.slot}</span>
              </div>
              <button
                className="specialist-button"
                type="button"
                onClick={() => onNavigate('appointments')}
              >
                Book
              </button>
            </article>
          ))}
        </div>
      </section>
    </section>
  )
}

export default HomePage
