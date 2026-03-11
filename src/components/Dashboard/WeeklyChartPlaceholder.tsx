import React from 'react';

const WeeklyChartPlaceholder: React.FC = () => {
  return (
    <div className="weekly-chart-container glass">
      <div className="chart-header">
        <h3>Weekly Attendance Overview</h3>
        <div className="chart-legend">
           <span className="legend-present"><span className="dot"></span>Present</span>
           <span className="legend-absent"><span className="dot"></span>Absent</span>
           <span className="legend-late"><span className="dot"></span>Late</span>
        </div>
      </div>
      <div className="chart-body">
         {/* Simple SVG placeholder resembling the wave chart in mockup */}
         <svg viewBox="0 0 800 150" className="mock-chart-svg" preserveAspectRatio="none">
             <path d="M0,150 L0,120 Q50,110 100,100 T200,80 T300,100 T400,50 T500,40 T600,100 T700,90 T800,120 L800,150 Z" 
                   fill="url(#gradPresent)" opacity="0.4" />
             <path d="M0,150 L0,130 Q100,140 200,120 T400,130 T600,80 T800,140 L800,150 Z" 
                   fill="url(#gradAbsent)" opacity="0.3" />
             
             {/* Lines */}
             <path d="M0,120 Q50,110 100,100 T200,80 T300,100 T400,50 T500,40 T600,100 T700,90 T800,120" 
                   fill="none" stroke="#10b981" strokeWidth="2" />
             <path d="M0,130 Q100,140 200,120 T400,130 T600,80 T800,140" 
                   fill="none" stroke="#ef4444" strokeWidth="2" strokeDasharray="5,5"/>

             <defs>
                 <linearGradient id="gradPresent" x1="0" y1="0" x2="0" y2="1">
                     <stop offset="0%" stopColor="#10b981" stopOpacity="0.8"/>
                     <stop offset="100%" stopColor="#12141d" stopOpacity="0"/>
                 </linearGradient>
                 <linearGradient id="gradAbsent" x1="0" y1="0" x2="0" y2="1">
                     <stop offset="0%" stopColor="#ef4444" stopOpacity="0.8"/>
                     <stop offset="100%" stopColor="#12141d" stopOpacity="0"/>
                 </linearGradient>
             </defs>
         </svg>
      </div>
    </div>
  );
};

export default WeeklyChartPlaceholder;
