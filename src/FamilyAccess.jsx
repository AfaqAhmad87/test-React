import React from 'react'

function FamilyAccess() {
  return (
    <div className="card">
              <div className="card-header">
                <h3><i className="fas fa-users"></i> Family Access</h3>
                <button className="btn btn-sm btn-success">
                  <i className="fas fa-plus"></i> Add
                </button>
              </div>

              <div className="family-member">
                <div className="family-avatar">
                  <i className="fas fa-user"></i>
                </div>
                <div>
                  <h4>Mary Smith</h4>
                  <p>Wife • Can view records & schedule appointments</p>
                </div>
              </div>
            </div>
          
  )
}

export default FamilyAccess