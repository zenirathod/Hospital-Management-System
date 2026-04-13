import { Link, useNavigate } from 'react-router-dom'

const Navbar = () => {
  const token = localStorage.getItem('token')
  const user = JSON.parse(localStorage.getItem('user') || 'null')
  const navigate = useNavigate()

  const handleLogout = () => {
    localStorage.removeItem('token')
    localStorage.removeItem('user')
    navigate('/')
  }

  return (
    <nav className="navbar">
      <div className="nav-container">
        <Link to="/" className="logo">
          🏥 Hospital Management
        </Link>
        
        <ul className="nav-links">
          <li><Link to="/">Home</Link></li>
          <li><Link to="/doctors">Doctors</Link></li>
          {!token && (
            <>
              <li><Link to="/info">About Us</Link></li>
              <li><Link to="https://zenirathod.github.io/hospital-dashboard/">Insights</Link></li>
            </>
          )}
          {token && user?.role === 'patient' && (
            <li><Link to="/book-appointment">Book Appointment</Link></li>
          )}
          {token && user?.role === 'doctor' && (
            <li><Link to="/doctor-dashboard">Doctor Panel</Link></li>
          )}
        </ul>

        <div className="auth-buttons">
          {token ? (
            <button className="btn btn-secondary" onClick={handleLogout}>
              Logout ({user?.name})
            </button>
          ) : (
            <>
              <Link to="/login" className="btn btn-primary">Login</Link>
              <Link to="/register" className="btn btn-secondary">Register</Link>
            </>
          )}
        </div>
      </div>
    </nav>
  )
}

export default Navbar