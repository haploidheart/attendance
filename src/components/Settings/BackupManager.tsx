import React from 'react';
import { exportBackupJSON, importBackupJSON } from '../../utils/csv';

const BackupManager: React.FC = () => {
  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (window.confirm('現在のデータは全て上書きされます。よろしいですか？')) {
      try {
        await importBackupJSON(file);
        alert('リストアが完了しました。ページを再読み込みします。');
        window.location.reload();
      } catch (err) {
        alert('エラーが発生しました: ' + err);
      }
    }
  };

  return (
    <div className="backup-manager glass">
      <h3>データの移行・バックアップ</h3>
      <div className="backup-actions">
        <div className="action-item">
          <p>現在の全てのデータをJSON形式で書き出します。</p>
          <button onClick={exportBackupJSON} className="btn-primary">バックアップを作成</button>
        </div>
        <hr />
        <div className="action-item">
          <p>バックアップファイル（.json）からデータを復元します。</p>
          <label className="btn-secondary">
            ファイルを選択
            <input type="file" accept=".json" onChange={handleFileChange} style={{ display: 'none' }} />
          </label>
        </div>
      </div>
    </div>
  );
};

export default BackupManager;
