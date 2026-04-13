import { Link } from 'react-router-dom'

const Doctors = () => {

  const doctors = [
    {
      name: "Dr. Aarav Mehta",
      department: "Cardiology",
      problems: "Heart disease, BP, Chest pain",
      education: "MBBS, MD Cardiology",
      timing: "Mon - Sat (10 AM - 2 PM)"
    },
    {
      name: "Dr. Riya Shah",
      department: "Gynecology",
      problems: "Pregnancy care, PCOS, Women health",
      education: "MBBS, MS Gynecology",
      timing: "Mon - Fri (11 AM - 4 PM)"
    },
    {
      name: "Dr. Kunal Patel",
      department: "Orthopedics",
      problems: "Fractures, Joint pain, Arthritis",
      education: "MBBS, MS Orthopedics",
      timing: "Tue - Sun (9 AM - 1 PM)"
    },
    {
      name: "Dr. Neha Joshi",
      department: "Pediatrics",
      problems: "Child health, Vaccination, Fever",
      education: "MBBS, MD Pediatrics",
      timing: "Mon - Sat (5 PM - 9 PM)"
    },
    {
      name: "Dr. Rahul Verma",
      department: "General Physician",
      problems: "Fever, Diabetes, Thyroid",
      education: "MBBS, MD Medicine",
      timing: "Daily (9 AM - 12 PM)"
    }
  ]

  return (
    <div className="container">
      <h1 style={{ textAlign: 'center', marginBottom: '2rem' }}>
        👨‍⚕️ Our Doctors
      </h1>

      {/* Flex Card */}
      <div className="table-card">
        <table className="doctor-table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Department</th>
              <th>Specialist In</th>
              <th>Education</th>
              <th>Available Timing</th>
              <th>Appointment</th>
            </tr>
          </thead>

          <tbody>
            {doctors.map((doc, index) => (
              <tr key={index}>
                <td>{doc.name}</td>
                <td>{doc.department}</td>
                <td>{doc.problems}</td>
                <td>{doc.education}</td>
                <td>{doc.timing}</td>
                <td>
                  <Link to="/book-appointment" className="btn btn-primary">
                    Book
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Styles */}
      <style>{`
        .table-card {
          background: #f8fbff;
          padding: 25px;
          border-radius: 15px;
          box-shadow: 0 4px 18px rgba(0,0,0,0.12);
          overflow-x: auto;
        }

        .doctor-table {
          width: 100%;
          border-collapse: collapse;
        }

        .doctor-table th {
          background: #0077ff;
          color: white;
          padding: 14px;
          text-align: left;
        }

        .doctor-table td {
          padding: 12px;
          border-bottom: 1px solid #eee;
        }

        .doctor-table tr:hover {
          background: #eef5ff;
        }

        .btn {
          padding: 6px 14px;
          font-size: 14px;
        }
      `}</style>
    </div>
  )
}

export default Doctors