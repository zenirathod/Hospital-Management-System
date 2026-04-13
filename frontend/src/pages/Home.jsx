const Home = () => {
  return (
    <div className="container">
      <div className="hero">
        <h1>Welcome to Hospital Management System</h1>
        <p>Book appointments with top doctors and manage your healthcare easily</p>
        <div style={{ marginTop: '2rem' }}>
          <a href="/doctors" className="btn btn-primary" style={{ fontSize: '1.2rem', padding: '1rem 2rem' }}>
            View All Doctors
          </a>
        </div>
      </div>
      
      <div className="container">
        <h2 style={{ textAlign: 'center', marginBottom: '3rem', color: '#333' }}>
          How it works
        </h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
          <div className="doctor-card" style={{ textAlign: 'center' }}>
            <h3>1. Register/Login</h3>
            <p>Create your patient account or login to get started</p>
          </div>
          <div className="doctor-card" style={{ textAlign: 'center' }}>
            <h3>2. Choose Doctor</h3>
            <p>Browse our list of specialist doctors</p>
          </div>
          <div className="doctor-card" style={{ textAlign: 'center' }}>
            <h3>3. Book Appointment</h3>
            <p>Select date, time and describe your problem</p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Home