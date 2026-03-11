import React, { useState } from 'react';
import './App.css';
import { format } from 'date-fns';
import { useLiveQuery } from 'dexie-react-hooks';
import { db } from './db/schema';
import Sidebar from './components/Navigation/Sidebar';
import StatsCards from './components/Dashboard/StatsCards';
import AttendanceList from './components/Attendance/AttendanceList';
import ReportPanel from './components/Report/ReportPanel';
import CSVImporter from './components/Common/CSVImporter';

const App: React.FC = () => {
  const [selectedDate, setSelectedDate] = useState(format(new Date(), 'yyyy-MM-dd'));
  const [view, setView] = useState<'dashboard' | 'reports' | 'settings'>('dashboard');
  
  const students = useLiveQuery(() => db.students.toArray());
  const records = useLiveQuery(() => db.attendance.where('date').equals(selectedDate).toArray(), [selectedDate]);

  // Sort students numerically by studentId
  const sortedStudents = React.useMemo(() => {
    if (!students) return [];
    return [...students].sort((a, b) => Number(a.studentId) - Number(b.studentId));
  }, [students]);

  const total = sortedStudents.length;
  
  // Create a map for quick record lookup
  const recordMap = new Map();
  if (records) {
    records.forEach(r => {
      const existing = recordMap.get(r.studentId);
      if (!existing || r.id! > existing.id!) {
        recordMap.set(r.studentId, r.status);
      }
    });
  }

  // Calculate statistics based on all students
  let present = 0, absent = 0, late = 0, early_leave = 0, official_absent = 0, suspension = 0;
  
  if (sortedStudents.length > 0) {
    sortedStudents.forEach(student => {
      const status = recordMap.get(student.studentId) || 'present';
      switch (status) {
        case 'present': present++; break;
        case 'absent': absent++; break;
        case 'late': late++; break;
        case 'early_leave': early_leave++; break;
        case 'official_absent': official_absent++; break;
        case 'suspension': suspension++; break;
      }
    });
  }

  const getHeaderTitle = () => {
    switch (view) {
      case 'dashboard': return 'Attendance Dashboard';
      case 'reports': return 'Attendance Reports';
      case 'settings': return 'Settings & Data Management';
      default: return 'Attendance App';
    }
  };

  return (
    <div className="app-layout">
      <Sidebar currentView={view} onViewChange={setView} />
      <main className="main-content">
        <header className="dashboard-header">
          <div className="header-title">
             <h2>{getHeaderTitle()}</h2>
          </div>
          {view === 'dashboard' && (
            <div className="header-actions">
              <div className="date-picker-styled glass">
                <input 
                  type="date" 
                  value={selectedDate} 
                  onChange={(e) => setSelectedDate(e.target.value)} 
                />
              </div>
            </div>
          )}
        </header>

        <div className="dashboard-content">
          {view === 'dashboard' ? (
            <>
              <StatsCards 
                  total={total} 
                  present={present} 
                  absent={absent} 
                  late={late} 
                  early_leave={early_leave} 
                  official_absent={official_absent} 
                  suspension={suspension} 
              />
              <AttendanceList date={selectedDate} />
            </>
          ) : view === 'reports' ? (
            <ReportPanel />
          ) : (
            <div className="settings-panel glass">
              <div className="settings-section">
                <h3>Data Management</h3>
                <p className="settings-description">
                  Upload a CSV file to import or update the student roster.
                </p>
                <CSVImporter onImport={() => setView('dashboard')} />
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default App;
