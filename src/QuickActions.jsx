import React from 'react'

function QuickActions() {
 return (
  <div className="right-column">
    {/* Quick Actions */}
    <div className="card">
      <div className="card-header">
        <h3><i className="fas fa-bolt"></i> Quick Actions</h3>
      </div>

      <div className="quick-actions-grid">
        <div className="action-card">
          <div className="action-icon"><i className="fas fa-vial"></i></div>
          <h4>Schedule Lab Test</h4>
          <p>Home collection</p>
        </div>

        <div className="action-card">
          <div className="action-icon"><i className="fas fa-file-upload"></i></div>
          <h4>Upload Documents</h4>
          <p>Scan reports</p>
        </div>

        <div className="action-card">
          <div className="action-icon"><i className="fas fa-file-medical"></i></div>
          <h4>Health Records</h4>
          <p>View history</p>
        </div>

        <div className="action-card">
          <div className="action-icon"><i className="fas fa-headset"></i></div>
          <h4>24/7 Support</h4>
          <p>Chat now</p>
        </div>

        <div className="action-card">
          <div className="action-icon"><i className="fas fa-credit-card"></i></div>
          <h4>Billing & Payments</h4>
          <p>View invoices</p>
        </div>

        <div className="action-card">
          <div className="action-icon"><i className="fas fa-share-alt"></i></div>
          <h4>Share Data</h4>
          <p>With family/doctor</p>
        </div>
      </div>
    </div>
  </div>
);

}

export default QuickActions