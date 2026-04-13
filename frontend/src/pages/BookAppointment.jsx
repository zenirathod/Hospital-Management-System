import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { doctorsAPI, appointmentsAPI } from '../services/api'

const BookAppointment = () => {
  const [formData, setFormData] = useState({
    doctorId: '',
    date: '',
    time: '',
    problemDescription: ''
  })
  const [doctors, setDoctors] = useState([])
  const [loading, setLoading] = useState(false)
  const [submitLoading, setSubmitLoading] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const navigate = useNavigate()

  useEffect(() => {
    const fetchDoctors = async () => {
      try {
        const data = await doctorsAPI.getAll()
        setDoctors(data)
      } catch (err) {
        setError('Failed to load doctors')
      }
    }
    fetchDoctors()
  }, [])

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setSubmitLoading(true)
    setError('')
    setSuccess('')

    try {
      await appointmentsAPI.book(formData)
      setSuccess('Appointment booked successfully!')
      setTimeout(() => navigate('/doctors'), 2000)
    } catch (err) {
      setError(err.message)
    } finally {
      setSubmitLoading(false)
    }
  }

  return (
    <div className="container">
      <div className="auth-container" style={{ maxWidth: '600px' }}>
        <h2>Book Appointment</h2>
        
        {error && <div className="error">{error}</div>}
        {success && <div className="success">{success}</div>}

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Select Doctor</label>
            <select 
              name="doctorId" 
              value={formData.doctorId} 
              onChange={handleChange}
              required
            >
              <option value="">Choose a doctor</option>
              {doctors.map(doctor => (
                <option key={doctor._id} value={doctor._id}>
                  {doctor.name} - {doctor.specialization}
                </option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label>Date</label>
            <input
              type="date"
              name="date"
              value={formData.date}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label>Time</label>
            <input
              type="time"
              name="time"
              value={formData.time}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label>Problem Description</label>
            <textarea
              name="problemDescription"
              rows="4"
              value={formData.problemDescription}
              onChange={handleChange}
              placeholder="Describe your health problem..."
              required
            />
          </div>

          <button 
            type="submit" 
            className="btn btn-primary" 
            style={{ width: '100%' }}
            disabled={submitLoading}
          >
            {submitLoading ? 'Booking...' : 'Book Appointment'}
          </button>
        </form>
      </div>
    </div>
  )
}

export default BookAppointment