import { Link } from 'react-router-dom';
import { Menu, Plus, LogOut } from 'lucide-react';
import useAuth from '../hooks/useAuth';

const Navbar = ({ title, subtitle, onMenuToggle }) => {
  const { user, logout } = useAuth();

  return (
    <header className="top-navbar">
      <div className="navbar-left">
        <button
          type="button"
          className="menu-toggle-btn"
          onClick={onMenuToggle}
          aria-label="Open navigation menu"
        >
          <Menu size={22} />
        </button>
        <div>
          <h1 className="navbar-title">{title}</h1>
          {subtitle && <p className="navbar-subtitle">{subtitle}</p>}
        </div>
      </div>

      <div className="navbar-actions">
        <Link to="/applications/add" className="btn btn-primary btn-sm">
          <Plus size={16} />
          <span className="hide-xs">Add Application</span>
        </Link>

        <div className="navbar-user-chip hide-sm">
          <span>{user?.name}</span>
        </div>

        <button
          type="button"
          className="btn btn-ghost btn-sm show-mobile-only"
          onClick={() => logout()}
          aria-label="Sign out"
          title="Sign Out"
        >
          <LogOut size={16} />
        </button>
      </div>
    </header>
  );
};

export default Navbar;
