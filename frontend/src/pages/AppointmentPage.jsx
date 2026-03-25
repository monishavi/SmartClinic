import { useCallback, useEffect, useState } from 'react'
import { createAppointment, fetchAppointments, fetchDoctors } from '../lib/api'

function formatAppointmentDate(value) {
  return new Intl.DateTimeFormat('en-US', {
    dateStyle: 'medium',
    timeStyle: 'short',
  }).format(new Date(value))
}

function getInitialForm(user) {
  return {
    patientName: user.fullName ?? user.name,
    patientUsername: user.username,
    viewerRole: user.role,
    doctorId: '',
    appointmentTime: '',
    reason: '',
  }
}

function AppointmentPage({ user, renderIcon }) {
  const [appointments, setAppointments] = useState([])
  const [doctors, setDoctors] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [showBookingForm, setShowBookingForm] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [formState, setFormState] = useState(() => getInitialForm(user))

  const loadAppointments = useCallback(async () => {
    try {
      setLoading(true)
      setError('')

      const [appointmentData, doctorData] = await Promise.all([
        fetchAppointments({ username: user.username, role: user.role }),
        fetchDoctors(),
      ])

      setAppointments(appointmentData)
      setDoctors(doctorData)
    } catch (requestError) {
      setError(requestError.message)
    } finally {
      setLoading(false)
    }
  }, [user.role, user.username])

  useEffect(() => {
    setFormState(getInitialForm(user))
  }, [user])

  useEffect(() => {
    loadAppointments()
  }, [loadAppointments])

  const handleInputChange = (event) => {
    const { name, value } = event.target
    setFormState((current) => ({
      ...current,
      [name]: value,
    }))
  }

  const handleSubmit = async (event) => {
    event.preventDefault()

    try {
      setSubmitting(true)
      setError('')

      await createAppointment({
        ...formState,
        doctorId: Number(formState.doctorId),
      })

      setShowBookingForm(false)
      setFormState(getInitialForm(user))
      await loadAppointments()
    } catch (requestError) {
      setError(requestError.message)
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <section className="appointments-page">
      <div className="appointments-page__header">
        <div>
          <h1>Your Appointments</h1>
          <p>Manage your upcoming and past medical consultations.</p>
        </div>

        <button className="icon-shell" type="button" onClick={loadAppointments} aria-label="Refresh appointments">
          {renderIcon('refresh')}
        </button>
      </div>

      {error ? <div className="feedback-banner feedback-banner--error">{error}</div> : null}

      <section className="appointments-panel">
        {loading ? (
          <div className="appointments-empty">
            <div className="appointments-empty__icon">{renderIcon('refresh')}</div>
            <h2>Loading appointments</h2>
            <p>We are syncing your booking details right now.</p>
          </div>
        ) : appointments.length === 0 ? (
          <div className="appointments-empty">
            <div className="appointments-empty__icon">{renderIcon('calendar')}</div>
            <h2>No appointments found</h2>
            <p>
              {user.role === 'PATIENT'
                ? "You haven't booked any consultations yet."
                : 'No appointment records are available for this role yet.'}
            </p>
            {user.role === 'PATIENT' || user.role === 'ADMIN' ? (
              <button
                className="cta-button cta-button--primary"
                type="button"
                onClick={() => setShowBookingForm(true)}
              >
                Book Your First Appointment
              </button>
            ) : null}
          </div>
        ) : (
          <div className="appointment-list">
            <div className="appointment-list__top">
              <div>
                <h2>Upcoming bookings</h2>
                <p>{appointments.length} appointment(s) linked to {user.username}</p>
              </div>
              {user.role === 'PATIENT' || user.role === 'ADMIN' ? (
                <button
                  className="cta-button cta-button--primary"
                  type="button"
                  onClick={() => setShowBookingForm(true)}
                >
                  Book New Appointment
                </button>
              ) : null}
            </div>

            <div className="appointment-list__grid">
              {appointments.map((appointment) => (
                <article className="appointment-card" key={appointment.id}>
                  <div className="appointment-card__head">
                    <span className={`status-pill status-pill--${appointment.status.toLowerCase()}`}>
                      {appointment.status}
                    </span>
                    <span className="appointment-card__date">
                      {formatAppointmentDate(appointment.appointmentTime)}
                    </span>
                  </div>

                  <h3>{appointment.doctorName}</h3>
                  <p>{appointment.specialty}</p>

                  <div className="appointment-card__meta">
                    <span>{appointment.clinicName}</span>
                    <span>{appointment.location}</span>
                  </div>

                  <div className="appointment-card__reason">
                    <strong>{appointment.bookedByRole === 'PATIENT' ? 'Reason' : 'Booked for'}</strong>
                    <span>{appointment.reason}</span>
                  </div>
                </article>
              ))}
            </div>
          </div>
        )}
      </section>

      {showBookingForm && (user.role === 'PATIENT' || user.role === 'ADMIN') ? (
        <section className="booking-form-card">
          <div className="booking-form-card__header">
            <div>
              <h2>Book an appointment</h2>
              <p>Choose your doctor, time, and consultation reason.</p>
            </div>
            <button className="icon-shell" type="button" onClick={() => setShowBookingForm(false)} aria-label="Close booking form">
              {renderIcon('close')}
            </button>
          </div>

          <form className="booking-form" onSubmit={handleSubmit}>
            <label className="field">
              <span>Patient name</span>
              <input name="patientName" value={formState.patientName} onChange={handleInputChange} required />
            </label>

            <label className="field">
              <span>Username</span>
              <input
                name="patientUsername"
                value={formState.patientUsername}
                onChange={handleInputChange}
                required
              />
            </label>

            <label className="field">
              <span>Select doctor</span>
              <select name="doctorId" value={formState.doctorId} onChange={handleInputChange} required>
                <option value="">Choose a doctor</option>
                {doctors.map((doctor) => (
                  <option key={doctor.id} value={doctor.id}>
                    {doctor.name} - {doctor.specialty}
                  </option>
                ))}
              </select>
            </label>

            <label className="field">
              <span>Appointment time</span>
              <input
                name="appointmentTime"
                type="datetime-local"
                value={formState.appointmentTime}
                onChange={handleInputChange}
                required
              />
            </label>

            <label className="field field--full">
              <span>Consultation reason</span>
              <textarea
                name="reason"
                rows="4"
                value={formState.reason}
                onChange={handleInputChange}
                placeholder="Describe the symptoms or reason for your appointment"
                required
              />
            </label>

            <div className="booking-form__actions">
              <button className="cta-button cta-button--secondary" type="button" onClick={() => setShowBookingForm(false)}>
                Cancel
              </button>
              <button className="cta-button cta-button--primary" type="submit" disabled={submitting}>
                {submitting ? 'Booking...' : 'Confirm Appointment'}
              </button>
            </div>
          </form>
        </section>
      ) : null}
    </section>
  )
}

export default AppointmentPage
