const Info = () => {
  const services = [
    "24/7 Emergency & Trauma Care",
    "General Physician Consultation",
    "Cardiology & Heart Care",
    "Orthopedic Treatment",
    "Pediatrics & Child Care",
    "Gynecology & Maternity",
    "Diagnostic Lab",
    "Online Appointment Booking"
  ]

  const facilities = [
    "Modern ICU & NICU",
    "MRI & CT Scan",
    "Digital X-Ray",
    "Ambulance Service",
    "Pharmacy 24/7",
    "Insurance Support"
  ]

  const doctors = [
    { name: "Dr. Aarav Mehta", dept: "Cardiologist" },
    { name: "Dr. Riya Shah", dept: "Gynecologist" },
    { name: "Dr. Kunal Patel", dept: "Orthopedic Surgeon" },
    { name: "Dr. Neha Joshi", dept: "Pediatrician" },
    { name: "Dr. Rahul Verma", dept: "General Physician" }
  ]

  const problems = [
    "Heart & BP Issues",
    "Fractures & Joint Pain",
    "Pregnancy Care",
    "Child Vaccination",
    "Diabetes & Thyroid",
    "Fever & Infections"
  ]

  return (
    <div className="container">
      <div className="auth-container" style={{ maxWidth: "1100px" }}>
        
        <h1 style={{ textAlign: "center" }}>🏥 Medicare Hospital</h1>
        <p style={{ textAlign: "center", color: "#666" }}>
          Compassion • Care • Cure
        </p>

        {/* ABOUT */}
        <section className="info-section">
          <h2>About Hospital</h2>
          <div className="info-card single">
            Lifecare Multispeciality Hospital provides advanced healthcare with
            modern technology and experienced doctors. Our mission is to deliver
            affordable and accessible healthcare for everyone.
          </div>
        </section>

        {/* SERVICES */}
        <section className="info-section">
          <h2>Our Services</h2>
          <div className="card-grid">
            {services.map((item, i) => (
              <div className="info-card" key={i}>🩺 {item}</div>
            ))}
          </div>
        </section>

        {/* FACILITIES */}
        <section className="info-section">
          <h2>Facilities</h2>
          <div className="card-grid">
            {facilities.map((item, i) => (
              <div className="info-card" key={i}>🏥 {item}</div>
            ))}
          </div>
        </section>

        {/* DOCTORS */}
        <section className="info-section">
          <h2>Our Doctors</h2>
          <div className="card-grid">
            {doctors.map((doc, i) => (
              <div className="info-card" key={i}>
                <h3>{doc.name}</h3>
                <p>{doc.dept}</p>
              </div>
            ))}
          </div>
        </section>

        {/* PROBLEMS */}
        <section className="info-section">
          <h2>Problems We Treat</h2>
          <div className="card-grid">
            {problems.map((item, i) => (
              <div className="info-card" key={i}>💊 {item}</div>
            ))}
          </div>
        </section>

        {/* CONTACT */}
        <section className="info-section">
          <h2>Contact</h2>
          <div className="card-grid">
            <div className="info-card">📍 Rajkot, Gujarat</div>
            <div className="info-card">📞 +91 98765 43210</div>
            <div className="info-card">✉ medicarehospital@gmail.com</div>
          </div>
        </section>

      </div>

      {/* PAGE STYLES */}
      <style>{`
        .info-section {
          margin-top: 35px;
        }

        .card-grid {
          display: flex;
          flex-wrap: wrap;
          gap: 20px;
          margin-top: 15px;
        }

        .info-card {
          flex: 1 1 250px;
          background: #f8fbff;
          padding: 18px;
          border-radius: 12px;
          box-shadow: 0 3px 10px rgba(0,0,0,0.08);
          transition: 0.3s;
        }

        .info-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 6px 18px rgba(0,0,0,0.15);
        }

        .single {
          flex: 100%;
        }

        h2 {
          margin-bottom: 10px;
        }
      `}</style>
    </div>
  )
}

export default Info