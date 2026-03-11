import React from 'react';
import { db } from '../../db/schema';
import { parseStudentCSV } from '../../utils/csv';

interface Props {
  onImport: () => void;
}

const CSVImporter: React.FC<Props> = ({ onImport }) => {
  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    try {
      const students = await parseStudentCSV(file);
      await db.students.bulkPut(students);
      alert(`${students.length} 名の名簿を読み込みました。`);
      onImport();
    } catch (err) {
      alert('CSVの読み込みに失敗しました: ' + err);
    }
  };

  return (
    <div className="csv-importer glass" style={{ padding: '1rem', marginTop: '1rem' }}>
      <p style={{ fontSize: '0.9rem', marginBottom: '0.5rem' }}>名簿CSV(UTF-8)を読み込む</p>
      <input 
        type="file" 
        accept=".csv" 
        onChange={handleFileChange} 
      />
    </div>
  );
};

export default CSVImporter;
