import React from 'react'

function Header() {
  return (
    <>
    {/* <h1>test</h1> */}
    
    <header className="header">
          <div className="logo">
            <i className="fas fa-heartbeat"></i>
            <div className="logo-text">
              <h1>GlobalCare Connect</h1>
              <p>Your Personal Health Portal</p>
            </div>
          </div>

          <div className="patient-controls">
            <button className="btn btn-primary">
              <i className="fas fa-calendar-plus"></i> Book Appointment
            </button>
            <button className="emergency-btn">
              <i className="fas fa-ambulance"></i> Emergency Help
            </button>
          </div>
        </header>

    </>
  )
}

export default Header