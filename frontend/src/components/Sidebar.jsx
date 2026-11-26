import { NavLink, useNavigate } from 'react-router-dom';
import {
  Briefcase,
  LayoutDashboard,
  PlusCircle,
  LogOut,
  X,
} from 'lucide-react';
import useAuth from '../hooks/useAuth';
import logoMark from '../assets/images/logo-mark.svg';

const Sidebar = ({ isOpen, onClose }) => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    onClose();
    navigate('/login');
  };

  const getInitials = (name) => {
    if (!name) return 'U';
    return name
      .trim()
      .split(/\s+/)
      .slice(0, 2)
      .map((part) => part[0].toUpperCase())
      .join('');
  };

  return (
    <>
      {isOpen && (
        <div
          className="sidebar-backdrop"
          onClick={onClose}
          aria-hidden="true"
        />
      )}

      <aside className={`sidebar ${isOpen ? 'sidebar-open' : ''}`}>
        <div className="sidebar-header">
          <div className="brand">
            <img src={logoMark} alt="CareerTrack Logo" className="brand-logo" />
            <div>
              <span className="brand-name">CareerTrack</span>
              <span className="brand-tag">Job Workspace</span>
            </div>
          </div>
          <button
            type="button"
            className="sidebar-close-btn"
            onClick={onClose}
            aria-label="Close navigation menu"
          >
            <X size={20} />
          </button>
        </div>

        <nav className="sidebar-nav" aria-label="Main navigation">
          <p className="sidebar-section-label">MENU</p>
          <NavLink
            to="/dashboard"
            onClick={onClose}
            className={({ isActive }) =>
              `sidebar-link ${isActive ? 'sidebar-link-active' : ''}`
            }
          >
            <LayoutDashboard size={18} />
            <span>Dashboard</span>
          </NavLink>

          <NavLink
            to="/applications/add"
            onClick={onClose}
            className={({ isActive }) =>
              `sidebar-link ${isActive ? 'sidebar-link-active' : ''}`
            }
          >
            <PlusCircle size={18} />
            <span>Add Application</span>
          </NavLink>

          <div className="sidebar-info-card">
            <div className="sidebar-info-icon">
              <Briefcase size={16} />
            </div>
            <div>
              <p className="sidebar-info-title">Stay Consistent</p>
              <p className="sidebar-info-text">
                Track every follow-up, interview stage, and offer in one organized pipeline.
              </p>
            </div>
          </div>
        </nav>

        <div className="sidebar-footer">
          <div className="user-pill">
            <div className="user-avatar" aria-hidden="true">
              {getInitials(user?.name)}
            </div>
            <div className="user-meta">
              <p className="user-name" title={user?.name}>
                {user?.name || 'User'}
              </p>
              <p className="user-email" title={user?.email}>
                {user?.email || ''}
              </p>
            </div>
          </div>

          <button
            type="button"
            className="logout-btn"
            onClick={handleLogout}
          >
            <LogOut size={16} />
            <span>Sign Out</span>
          </button>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;
