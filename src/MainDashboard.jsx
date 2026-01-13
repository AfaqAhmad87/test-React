// src/components/MainDashboard.jsx
import React from 'react';
import UpcomingAppointments from './UpcomingAppointments';
import QuickActions from './QuickActions';
import RecentLabReports from './RecentLabReports';
import HealthMetrics from './HealthMetrics';
import CurrentMedication from './CurrentMedication';
import HealthAndWellnessArticle from './HealthAndWellnessArticle';
import FamilyAccess from './FamilyAccess';
function MainDashboard() {
  return (
   <div className="dashboard-grid">
      {/* Left Column */}
      <div className="left-column">
        <UpcomingAppointments />
   
        <HealthMetrics />
        <CurrentMedication />
      </div>

      {/* Right Column */}
      <div className="right-column">
             <QuickActions/>
<RecentLabReports/>
<HealthAndWellnessArticle/>
<FamilyAccess/>
    
      
      </div>
    </div>
  );
}

export default MainDashboard;