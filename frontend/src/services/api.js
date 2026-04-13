// API service with JWT authentication
const API_BASE_URL = '/api'

const apiCall = async (endpoint, options = {}) => {
  const token = localStorage.getItem('token')
  
  const config = {
    headers: {
      'Content-Type': 'application/json',
      ...(token && { Authorization: `Bearer ${token}` })
    },
    ...options
  }

  const response = await fetch(`${API_BASE_URL}${endpoint}`, config)
  
  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}))
    throw new Error(errorData.message || `HTTP error! status: ${response.status}`)
  }

  return response.ok ? response.json() : response
}

export const authAPI = {
  register: (userData) => apiCall('/auth/register', {
    method: 'POST',
    body: JSON.stringify(userData)
  }),
  login: (credentials) => apiCall('/auth/login', {
    method: 'POST',
    body: JSON.stringify(credentials)
  })
}

export const doctorsAPI = {
  getAll: () => apiCall('/doctors')
}

export const appointmentsAPI = {
  book: (appointmentData) => apiCall('/appointments/book', {
    method: 'POST',
    body: JSON.stringify(appointmentData)
  }),
  getPatientAppointments: () => apiCall('/appointments/my-appointments'),
  getDoctorAppointments: () => apiCall('/appointments/doctor-appointments'),
  updateStatus: (id, status) => apiCall(`/appointments/${id}/status`, {
    method: 'PATCH',
    body: JSON.stringify({ status })
  })
}