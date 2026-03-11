import { 
  LayoutDashboard, 
  FileText,
  Settings
} from 'lucide-react';

interface SidebarProps {
  currentView: 'dashboard' | 'reports' | 'settings';
  onViewChange: (view: 'dashboard' | 'reports' | 'settings') => void;
}

const Sidebar: React.FC<SidebarProps> = ({ currentView, onViewChange }) => {
  return (
    <aside className="sidebar glass">
      <nav className="sidebar-nav">
        <ul>
          <li 
            className={currentView === 'dashboard' ? 'active' : ''} 
            onClick={() => onViewChange('dashboard')}
          >
            <LayoutDashboard size={18} />
            <span>Dashboard</span>
            {currentView === 'dashboard' && <span className="badge">Active</span>}
          </li>
          <li
            className={currentView === 'reports' ? 'active' : ''}
            onClick={() => onViewChange('reports')}
          >
            <FileText size={18} />
            <span>Reports</span>
            {currentView === 'reports' && <span className="badge">Active</span>}
          </li>
          <li
            className={currentView === 'settings' ? 'active' : ''}
            onClick={() => onViewChange('settings')}
          >
            <Settings size={18} />
            <span>Settings</span>
            {currentView === 'settings' && <span className="badge">Active</span>}
          </li>
        </ul>
      </nav>
    </aside>
  );
};

export default Sidebar;
