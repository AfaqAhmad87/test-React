import React from 'react'

function InsuranceCoverage() {
  return (
  <>
  
    <div className="card insurance-card">
          <div className="card-header">
            <h3><i className="fas fa-shield-alt"></i> Insurance Coverage</h3>
            <button className="btn btn-sm btn-primary">
              <i className="fas fa-edit"></i> Update
            </button>
          </div>

          <div className="insurance-grid">
            <div className="insurance-item">
              <h4>Primary Insurance</h4>
              <p><strong>Provider:</strong> Medicare Part D</p>
              <p><strong>Member ID:</strong> MED123456789</p>
              <p><strong>Coverage:</strong> 80% after deductible</p>
            </div>

            <div className="insurance-item">
              <h4>Recent Claims</h4>
              <p><strong>Last Claim:</strong> Oct 15, 2024 - $150</p>
              <p><strong>Status:</strong> <span className="success">Paid</span></p>
              <p><strong>Out-of-pocket:</strong> $30 remaining</p>
            </div>

            <div className="insurance-item">
              <h4>Prescription Coverage</h4>
              <p><strong>Tier 1:</strong> $10 co-pay</p>
              <p><strong>Tier 2:</strong> $25 co-pay</p>
              <p><strong>Mail Order:</strong> 90-day supply available</p>
            </div>
          </div>
        </div>
    

      
      <button className="accessibility-btn">
        <i className="fas fa-universal-access"></i>
      </button>
  
  </>
  )
}

export default InsuranceCoverage