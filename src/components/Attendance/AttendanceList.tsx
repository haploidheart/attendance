import React from 'react';
import { useLiveQuery } from 'dexie-react-hooks';
import { db } from '../../db/schema';

import { Check, X, Clock, ChevronDown } from 'lucide-react';

const STATUS_OPTIONS = [
  { value: 'present', label: '出席', icon: Check },
  { value: 'absent', label: '欠席', icon: X },
  { value: 'late', label: '遅刻', icon: Clock },
  { value: 'early_leave', label: '早退', icon: Clock },
  { value: 'official_absent', label: '公欠', icon: Check },
  { value: 'suspension', label: '出停', icon: X },
];

const StatusDropdown: React.FC<{
  currentStatus: string;
  studentId: string;
  onUpdate: (id: string, status: string) => void;
}> = ({ currentStatus, studentId, onUpdate }) => {
  const [isOpen, setIsOpen] = React.useState(false);
  const dropdownRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const currentOption = STATUS_OPTIONS.find(opt => opt.value === currentStatus) || STATUS_OPTIONS[0];
  const CurrentIcon = currentOption.icon;

  return (
    <div className="custom-status-dropdown" ref={dropdownRef}>
      <button 
        className={`status-badge ${currentStatus}`} 
        onClick={() => setIsOpen(!isOpen)}
      >
        <CurrentIcon size={14} /> {currentOption.label.split(' ')[0]}
        <ChevronDown size={14} className="dropdown-arrow" />
      </button>
      
      {isOpen && (
        <div className="dropdown-menu glass">
          {STATUS_OPTIONS.map(opt => {
            const Icon = opt.icon;
            return (
              <button
                key={opt.value}
                className={`dropdown-item ${opt.value} ${currentStatus === opt.value ? 'selected' : ''}`}
                onClick={() => {
                  onUpdate(studentId, opt.value);
                  setIsOpen(false);
                }}
              >
                <Icon size={14} /> {opt.label}
              </button>
            )
          })}
        </div>
      )}
    </div>
  );
};

export const AttendanceList: React.FC<{ date: string }> = ({ date }) => {
  const students = useLiveQuery(() => db.students.toArray());
  const records = useLiveQuery(() => db.attendance.where('date').equals(date).toArray(), [date]);

  // Sort students numerically by studentId
  const sortedStudents = React.useMemo(() => {
    if (!students) return [];
    return [...students].sort((a, b) => Number(a.studentId) - Number(b.studentId));
  }, [students]);

  const updateStatus = async (studentId: string, status: string) => {
    const existingRecords = await db.attendance.where({ date, studentId }).toArray();
    
    if (existingRecords.length > 0) {
      const latestRecord = existingRecords.reduce((prev, current) => 
        (Number(prev.id) > Number(current.id)) ? prev : current
      );
      
      await db.attendance.update(latestRecord.id!, { 
        status: status as import('../../db/schema').AttendanceRecord['status']
      });
      
      for (const record of existingRecords) {
        if (record.id !== latestRecord.id) {
          await db.attendance.delete(record.id!);
        }
      }
    } else {
      await db.attendance.add({
        date,
        studentId,
        status: status as import('../../db/schema').AttendanceRecord['status']
      });
    }
  };

  const getStatusDisplay = (status: string, studentId: string) => {
     return (
       <StatusDropdown 
         currentStatus={status} 
         studentId={studentId} 
         onUpdate={updateStatus} 
       />
     );
  };

  if (!students) return <div>Loading roster...</div>;

  return (
    <div className="summary-roster glass">
      <div className="roster-header">
        <h3>Student Roster <span>({sortedStudents.length} Students)</span></h3>
      </div>
      <div className="roster-table-container">
        <table className="roster-table">
          <thead>
            <tr>
              <th>Student Name</th>
              <th>ID</th>
              <th>Class</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {sortedStudents.map(student => {
              const studentRecords = records?.filter(r => r.studentId === student.studentId) || [];
              const record = studentRecords[studentRecords.length - 1];
              const currentStatus = record?.status || 'present';

              return (
                <tr key={student.studentId} className="roster-row">
                  <td className="roster-name-cell">
                    <div className="student-avatar">
                       {/* Placeholder avatar with initials */}
                       {student.name.charAt(0)}
                    </div>
                    <span>{student.name}</span>
                  </td>
                  <td className="roster-id-cell">{student.studentId}</td>
                  <td className="roster-class-cell">Homeroom</td>
                  <td className="roster-status-cell">
                     {getStatusDisplay(currentStatus, student.studentId)}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AttendanceList;
