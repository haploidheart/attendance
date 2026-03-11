import React, { useState } from 'react';
import { startOfMonth, endOfMonth, startOfWeek, endOfWeek, format } from 'date-fns';
import { useAttendanceSummary } from '../../hooks/useAttendance';
import { exportAttendanceCSV } from '../../utils/csv';

const ReportPanel: React.FC = () => {
  const [range, setRange] = useState({
    start: format(startOfMonth(new Date()), 'yyyy-MM-dd'),
    end: format(endOfMonth(new Date()), 'yyyy-MM-dd')
  });

  const summaryData = useAttendanceSummary(range.start, range.end);

  const setMonthly = () => {
    const now = new Date();
    setRange({
      start: format(startOfMonth(now), 'yyyy-MM-dd'),
      end: format(endOfMonth(now), 'yyyy-MM-dd')
    });
  };

  const setWeekly = () => {
    const now = new Date();
    setRange({
      start: format(startOfWeek(now, { weekStartsOn: 1 }), 'yyyy-MM-dd'),
      end: format(endOfWeek(now, { weekStartsOn: 1 }), 'yyyy-MM-dd')
    });
  };

  const handleExport = () => {
    if (!summaryData) return;
    const filename = `attendance_report_${range.start}_to_${range.end}`;
    exportAttendanceCSV(summaryData, filename);
  };

  return (
    <div className="report-panel glass">
      <div className="controls">
        <div className="presets">
          <button onClick={setMonthly}>今月</button>
          <button onClick={setWeekly}>今週</button>
        </div>
        <div className="custom-range">
          <input type="date" value={range.start} onChange={e => setRange({...range, start: e.target.value})} />
          <span>〜</span>
          <input type="date" value={range.end} onChange={e => setRange({...range, end: e.target.value})} />
        </div>
        <button className="export-btn" onClick={handleExport}>CSV出力</button>
      </div>

      <div className="preview-table">
        <table>
          <thead>
            <tr>
              <th>番号</th><th>氏名</th><th>欠席</th><th>遅刻</th><th>早退</th><th>公欠</th><th>出停</th>
            </tr>
          </thead>
          <tbody>
            {summaryData?.map(row => (
              <tr key={row.番号}>
                <td>{row.番号}</td>
                <td>{row.氏名}</td>
                <td>{row.欠席}</td>
                <td>{row.遅刻}</td>
                <td>{row.早退}</td>
                <td>{row.公欠}</td>
                <td>{row.出停}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ReportPanel;
