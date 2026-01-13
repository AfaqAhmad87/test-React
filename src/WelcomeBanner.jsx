import React from 'react'

function WelcomeBanner() {
  return (
    <>
    <section className="welcome-banner">
          <div className="patient-greeting">
            <h2>Welcome back, John!</h2>
            <p>Your health is in good hands. Here's your health overview for today.</p>
            <div className="status-badges">
              <span className="status-badge status-active">
                <i className="fas fa-check-circle"></i> Active Patient
              </span>
              <span className="status-badge status-completed">
                <i className="fas fa-shield-alt"></i> Insured: Medicare
              </span>
            </div>
          </div>

          <div className="health-summary">
            <div className="health-item">
              <div className="health-value">4.8</div>
              <div className="health-label">Health Score</div>
            </div>
            <div className="health-item">
              <div className="health-value">98%</div>
              <div className="health-label">Medication Adherence</div>
            </div>
            <div className="health-item">
              <div className="health-value">28</div>
              <div className="health-label">Days Active</div>
            </div>
          </div>
        </section>
    </>
  )
}

export default WelcomeBanner