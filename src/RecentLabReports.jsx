import React from 'react'

function RecentLabReports() {
  return (
    <div className="card">
              <div className="card-header">
                <h3><i className="fas fa-file-medical-alt"></i> Recent Lab Results</h3>
                <button className="btn btn-sm btn-primary">View All</button>
              </div>

              <div className="lab-result-item normal">
                <div className="result-header">
                  <h4>Lipid Panel</h4>
                  <span className="status-success">
                    <i className="fas fa-check-circle"></i> Normal
                  </span>
                </div>
                <p className="result-date">Collected: Oct 24, 2024 • Reviewed by Dr. Johnson</p>
                <div className="result-values">
                  <div className="result-value">
                    <div className="result-label">Total Cholesterol</div>
                    <div className="result-number">185 mg/dL</div>
                  </div>
                  <div className="result-value">
                    <div className="result-label">LDL</div>
                    <div className="result-number">95 mg/dL</div>
                  </div>
                </div>
              </div>

              <div className="lab-result-item abnormal">
                <div className="result-header">
                  <h4>Complete Blood Count</h4>
                  <span className="status-danger">
                    <i className="fas fa-exclamation-triangle"></i> Abnormal
                  </span>
                </div>
                <p className="result-date">Collected: Oct 20, 2024 • Dr. notified</p>
                <div className="result-values">
                  <div className="result-value abnormal">
                    <div className="result-label danger">WBC Count</div>
                    <div className="result-number danger">15.2k/μL</div>
                    <div className="result-status danger">High</div>
                  </div>
                  <div className="result-value">
                    <div className="result-label">Hemoglobin</div>
                    <div className="result-number">14.2 g/dL</div>
                  </div>
                </div>
              </div>
            </div>
  )
}

export default RecentLabReports