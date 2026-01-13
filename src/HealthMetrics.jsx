import React from 'react'

function HealthMetrics() {
  return (
  
    <div className="card">
              <div className="card-header">
                <h3><i className="fas fa-heartbeat"></i> Health Metrics</h3>
                <button className="btn btn-sm btn-success">
                  <i className="fas fa-plus"></i> Log Reading
                </button>
              </div>

              <div className="metrics-grid">
                <div className="metric-card">
                  <div className="metric-value warning">145/95</div>
                  <div className="metric-label">Blood Pressure</div>
                  <small className="warning">Monitor daily</small>
                </div>

                <div className="metric-card">
                  <div className="metric-value normal">128</div>
                  <div className="metric-label">Glucose (mg/dL)</div>
                  <small className="success">Within range</small>
                </div>

                <div className="metric-card">
                  <div className="metric-value normal">185</div>
                  <div className="metric-label">Weight (lbs)</div>
                  <small className="success">Stable</small>
                </div>

                <div className="metric-card">
                  <div className="metric-value normal">8,542</div>
                  <div className="metric-label">Daily Steps</div>
                  <small className="success">Goal: 10,000</small>
                </div>
              </div>
            </div>
  
  )
}

export default HealthMetrics