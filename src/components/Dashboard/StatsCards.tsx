import React from 'react';

interface StatsCardsProps {
  total: number;
  present: number;
  absent: number;
  late: number;
  early_leave: number;
  official_absent: number;
  suspension: number;
}

const StatsCards: React.FC<StatsCardsProps> = ({ total, present, absent, late, early_leave, official_absent, suspension }) => {
  const attendanceRate = total > 0 ? Math.round((present / total) * 100) : 0;

  return (
    <div className="stats-cards-container">
      {/* Total Students Card */}
      <div className="stat-card glass total-card">
        <div className="stat-info">
          <h4>総生徒数</h4>
          <span className="stat-number">{total}</span>
        </div>
        <div className="stat-chart">
           <div className="circular-progress">
              <span>{attendanceRate}%</span>
           </div>
        </div>
      </div>

      {/* Present Card */}
      <div className="stat-card glass present-card">
        <div className="stat-info">
          <h4>出席</h4>
          <span className="stat-number">{present}</span>
        </div>
        <div className="stat-top-right">
          <span className="dot"></span>
          <span className="small-num">{present}</span>
        </div>
      </div>

      {/* Absent Card */}
      <div className="stat-card glass absent-card">
        <div className="stat-info">
          <h4>欠席</h4>
          <span className="stat-number">{absent}</span>
        </div>
        <div className="stat-top-right">
          <span className="small-num badge">{absent}</span>
        </div>
      </div>

      {/* Late Card */}
      <div className="stat-card glass late-card">
        <div className="stat-info">
          <h4>遅刻</h4>
          <span className="stat-number">{late}</span>
        </div>
        <div className="stat-top-right">
          <span className="small-num badge">{late}</span>
        </div>
      </div>

      {/* Early Leave Card */}
      <div className="stat-card glass early-leave-card">
        <div className="stat-info">
          <h4>早退</h4>
          <span className="stat-number">{early_leave}</span>
        </div>
      </div>

      {/* Official Absent Card */}
      <div className="stat-card glass official-absent-card">
        <div className="stat-info">
          <h4>公欠</h4>
          <span className="stat-number">{official_absent}</span>
        </div>
      </div>

      {/* Suspension Card */}
      <div className="stat-card glass suspension-card">
        <div className="stat-info">
          <h4>出停</h4>
          <span className="stat-number">{suspension}</span>
        </div>
      </div>
    </div>
  );
};

export default StatsCards;
