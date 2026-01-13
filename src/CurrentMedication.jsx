import React from 'react'

function CurrentMedication() {
  return (
    <>
      <div className="card">
        <div className="card-header">
          <h3>
            <i className="fas fa-prescription"></i> Current Medications
          </h3>
          <button className="btn btn-sm btn-primary">
            <i className="fas fa-sync"></i> Request Refill
          </button>
        </div>

        <div className="prescription-item">
          <div className="prescription-icon">
            <i className="fas fa-pills"></i>
          </div>
          <div className="prescription-details">
            <h4>Atorvastatin 20mg</h4>
            <p>Take 1 tablet daily at bedtime • 30 tablets remaining</p>
            <div className="prescription-status-group">
              <span className="prescription-status status-active">
                <i className="fas fa-truck"></i> Delivery Scheduled
              </span>
              <span className="next-refill">Next refill: 2 weeks</span>
            </div>
          </div>
          <div className="appointment-actions">
            <button className="btn btn-sm btn-warning">
              <i className="fas fa-map-marker-alt"></i> Track
            </button>
          </div>
        </div>

        <div className="prescription-item">
          <div className="prescription-icon">
            <i className="fas fa-pills"></i>
          </div>
          <div className="prescription-details">
            <h4>Lisinopril 10mg</h4>
            <p>Take 1 tablet daily in morning • 15 tablets remaining</p>
            <div className="prescription-status-group">
              <span className="prescription-status status-pending">
                <i className="fas fa-clock"></i> Refill Pending
              </span>
              <span className="warning-text">Refill now</span>
            </div>
          </div>
          <div className="appointment-actions">
            <button className="btn btn-sm btn-success">
              <i className="fas fa-sync"></i> Refill
            </button>
          </div>
        </div>
      </div>
    </>
  )
}

export default CurrentMedication
