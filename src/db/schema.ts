import Dexie from 'dexie';
import type { Table } from 'dexie';

export interface Student {
  id?: number;
  studentId: string; // 出席番号
  name: string;
  katakana?: string;
  gender?: string;
  note?: string;
}

export interface AttendanceRecord {
  id?: number;
  date: string; // YYYY-MM-DD
  studentId: string;
  status: 'present' | 'absent' | 'late' | 'early_leave' | 'official_absent' | 'suspension';
}

export class AttendanceDatabase extends Dexie {
  students!: Table<Student>;
  attendance!: Table<AttendanceRecord>;

  constructor() {
    super('AttendanceDB');
    this.version(1).stores({
      students: '++id, &studentId, name, katakana',
      attendance: '++id, [date+studentId], status, date, studentId'
    });
  }
}

export const db = new AttendanceDatabase();
