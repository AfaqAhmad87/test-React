import React from 'react'

function UpcomingAppointments() {
  return (
    <div className="card">
      <div className="card-header">
        <h3>
          <i className="fas fa-calendar-check"></i> Upcoming Appointments
        </h3>
        <button className="btn btn-sm btn-primary">View All</button>
      </div>

      <div className="appointment-item upcoming">
        <div className="doctor-avatar">SJ</div>
        <div className="appointment-details">
          <h4>Dr. Sarah Johnson - Cardiology</h4>
          <div className="appointment-meta">
            <span><i className="far fa-clock"></i> Today, 09:00 AM</span>
            <span><i className="fas fa-video"></i> Video Consultation</span>
            <span><i className="fas fa-stethoscope"></i> Hypertension Follow-up</span>
          </div>
          <p className="appointment-note">
            Room opens in 15 minutes. Please prepare your recent blood pressure readings.
          </p>
        </div>
        <div className="appointment-actions">
          <button className="btn btn-sm btn-primary">
            <i className="fas fa-video"></i> Join Now
          </button>
          <button className="btn btn-sm btn-warning">
            <i className="fas fa-calendar-alt"></i> Reschedule
          </button>
        </div>
      </div>

      <div className="appointment-item">
        <div className="doctor-avatar">RC</div>
        <div className="appointment-details">
          <h4>Dr. Robert Chen - Endocrinology</h4>
          <div className="appointment-meta">
            <span><i className="far fa-calendar"></i> Tomorrow, 2:30 PM</span>
            <span><i className="fas fa-video"></i> Video Consultation</span>
            <span><i className="fas fa-syringe"></i> Diabetes Management</span>
          </div>
        </div>
        <div className="appointment-actions">
          <button className="btn btn-sm btn-primary">
            <i className="fas fa-clipboard-list"></i> Prepare
          </button>
        </div>
      </div>
    </div>
  )
}

export default UpcomingAppointments