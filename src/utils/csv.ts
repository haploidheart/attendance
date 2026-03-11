import Papa from 'papaparse';
import { db } from '../db/schema';
import type { Student } from '../db/schema';
import { format } from 'date-fns';
// 名簿CSVの読み込み
export const parseStudentCSV = (file: File): Promise<Student[]> => {
  return new Promise((resolve, reject) => {
    Papa.parse(file, {
      header: true,
      skipEmptyLines: true,
      complete: (results) => {
        const students: Student[] = (results.data as Record<string, string>[]).map((row) => ({
          studentId: row.student_id || row.番号 || '',
          name: row.name || row.氏名 || '',
          katakana: row.katakana || row.フリガナ || '',
          gender: row.gender || row.性別 || '',
          note: row.note || row.備考 || '',
        })).filter(s => s.studentId && s.name);
        resolve(students);
      },
      error: (err) => reject(err),
    });
  });
};

// 集計CSVの出力
export const exportAttendanceCSV = (data: Record<string, unknown>[], filename: string) => {
  const csv = Papa.unparse({
    fields: ["番号", "氏名", "欠席", "遅刻", "早退", "公欠", "出停"],
    data: data
  });
  
  const blob = new Blob(["\ufeff" + csv], { type: 'text/csv;charset=utf-8;' });
  const link = document.createElement("a");
  const url = URL.createObjectURL(blob);
  link.setAttribute("href", url);
  link.setAttribute("download", `${filename}.csv`);
  link.style.visibility = 'hidden';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
};

// データベースのバックアップ (JSON)
export const exportBackupJSON = async () => {
  const students = await db.students.toArray();
  const attendance = await db.attendance.toArray();
  const backupData = { students, attendance, exportedAt: new Date().toISOString() };
  
  const blob = new Blob([JSON.stringify(backupData, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = `attendance_backup_${format(new Date(), 'yyyyMMdd')}.json`;
  link.click();
};

// データベースのリストア (JSON)
export const importBackupJSON = async (file: File) => {
  const text = await file.text();
  const data = JSON.parse(text);
  
  await db.transaction('rw', db.students, db.attendance, async () => {
    await db.students.clear();
    await db.attendance.clear();
    await db.students.bulkAdd(data.students);
    await db.attendance.bulkAdd(data.attendance);
  });
};
