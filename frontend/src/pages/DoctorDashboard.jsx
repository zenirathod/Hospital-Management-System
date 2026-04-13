import { useState, useEffect } from 'react'
import { appointmentsAPI } from '../services/api'

const DoctorDashboard = () => {
  const [appointments, setAppointments] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [updatingId, setUpdatingId] = useState(null)

  useEffect(() => {
    fetchAppointments()
  }, [])

  const fetchAppointments = async () => {
    try {
      const data = await appointmentsAPI.getDoctorAppointments()
      setAppointments(data)
    } catch (err) {
      setError('Failed to load appointments')
    } finally {
      setLoading(false)
    }
  }

  const handleStatusUpdate = async (id, status) => {
    setUpdatingId(id)
    try {
      await appointmentsAPI.updateStatus(id, status)
      // Refresh appointments
      fetchAppointments()
    } catch (err) {
      setError('Failed to update status')
    } finally {
      setUpdatingId(null)
    }
  }

  const getStatusClass = (status) => {
    switch(status) {
      case 'Approved': return 'status-approved'
      case 'Rejected': return 'status-rejected'
      default: return 'status-pending'
    }
  }

  if (loading) {
    return <div className="container"><div className="loading">Loading appointments...</div></div>
  }

  return (
    <div className="container">
      <h1 style={{ marginBottom: '2rem', color: '#333' }}>Doctor Dashboard</h1>
      
      {error && <div className="error">{error}</div>}

      <div className="table-container">
        <table>
          <thead>
            <tr>
              <th>Patient</th>
              <th>Date & Time</th>
              <th>Problem</th>
              <th>Phone</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {appointments.map(appointment => (
              <tr key={appointment._id}>
                <td>{appointment.patientId?.name}</td>
                <td>
                  {new Date(appointment.date).toLocaleDateString()} <br />
                  <small>{appointment.time}</small>
                </td>
                <td>{appointment.problemDescription}</td>
                <td>{appointment.patientId?.phone}</td>
                <td>
                  <span className={getStatusClass(appointment.status)}>
                    {appointment.status}
                  </span>
                </td>
                <td>
                  {appointment.status === 'Pending' && (
                    <>
                      <button
                        className="btn-approve"
                        onClick={() => handleStatusUpdate(appointment._id, 'Approved')}
                        disabled={updatingId === appointment._id}
                      >
                        {updatingId === appointment._id ? '...' : 'Approve'}
                      </button>
                      <button
                        className="btn-reject"
                        onClick={() => handleStatusUpdate(appointment._id, 'Rejected')}
                        disabled={updatingId === appointment._id}
                      >
                        {updatingId === appointment._id ? '...' : 'Reject'}
                      </button>
                    </>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {appointments.length === 0 && (
        <div style={{ textAlign: 'center', padding: '3rem', color: '#666' }}>
          No appointments yet
        </div>
      )}
    </div>
  )
}

export default DoctorDashboard