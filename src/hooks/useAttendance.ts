import { useLiveQuery } from 'dexie-react-hooks';
import { db } from '../db/schema';

export const useAttendanceSummary = (startDate: string, endDate: string) => {
  return useLiveQuery(async () => {
    const students = await db.students.orderBy('studentId').toArray();
    const records = await db.attendance
      .where('date')
      .between(startDate, endDate, true, true)
      .toArray();

    return students.map(student => {
      const allStudentRecords = records.filter(r => r.studentId === student.studentId);
      
      const dailyRecordsMap = new Map<string, typeof records[0]>();
      allStudentRecords.forEach(record => {
         const existing = dailyRecordsMap.get(record.date);
         if (!existing || record.id! > existing.id!) {
             dailyRecordsMap.set(record.date, record);
         }
      });
      const uniqueStudentRecords = Array.from(dailyRecordsMap.values());

      return {
        番号: student.studentId,
        氏名: student.name,
        欠席: uniqueStudentRecords.filter(r => r.status === 'absent').length,
        遅刻: uniqueStudentRecords.filter(r => r.status === 'late').length,
        早退: uniqueStudentRecords.filter(r => r.status === 'early_leave').length,
        公欠: uniqueStudentRecords.filter(r => r.status === 'official_absent').length,
        出停: uniqueStudentRecords.filter(r => r.status === 'suspension').length,
      };
    });
  }, [startDate, endDate]);
};
