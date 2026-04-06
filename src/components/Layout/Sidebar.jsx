import { NavLink } from 'react-router-dom';
import { LayoutDashboard, ArrowLeftRight, Sun, Moon, ShieldCheck, Eye, TrendingUp } from 'lucide-react';
import { useApp } from '../../context/useApp';

export default function Sidebar({ mobileOpen, onClose }) {
  const { theme, toggleTheme, role, toggleRole } = useApp();

  const handleNavClick = () => {
    if (onClose) onClose();
  };

  return (
    <aside className={`sidebar${mobileOpen ? ' sidebar-open' : ''}`}>
      {/* Logo */}
      <div className="sidebar-logo">
        <div className="logo-icon">
          <TrendingUp size={18} color="white" />
        </div>
        <div>
          <div className="logo-text">FinanceOS</div>
          <div className="logo-sub">Dashboard</div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="sidebar-nav">
        <span className="nav-label">Main</span>

        <NavLink
          to="/"
          end
          id="nav-dashboard"
          className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
          onClick={handleNavClick}
        >
          <LayoutDashboard size={18} className="nav-icon" />
          Overview
        </NavLink>

        <NavLink
          to="/transactions"
          id="nav-transactions"
          className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
          onClick={handleNavClick}
        >
          <ArrowLeftRight size={18} className="nav-icon" />
          Transactions
        </NavLink>
      </nav>

      {/* Footer Controls */}
      <div className="sidebar-footer">
        {/* Role Toggle */}
        <button
          id="btn-role-toggle"
          className="control-btn"
          onClick={toggleRole}
          title={`Switch to ${role === 'admin' ? 'Viewer' : 'Admin'} mode`}
        >
          <span className="btn-left">
            {role === 'admin'
              ? <ShieldCheck size={15} />
              : <Eye size={15} />}
            <span className={`badge ${role}`}>{role === 'admin' ? 'Admin' : 'Viewer'}</span>
          </span>
          <div className={`toggle ${role === 'admin' ? 'on' : 'off'}`} />
        </button>

        {/* Theme Toggle */}
        <button
          id="btn-theme-toggle"
          className="control-btn"
          onClick={toggleTheme}
          title="Toggle theme"
        >
          <span className="btn-left">
            {theme === 'dark' ? <Moon size={15} /> : <Sun size={15} />}
            <span style={{ fontSize: 13 }}>{theme === 'dark' ? 'Dark Mode' : 'Light Mode'}</span>
          </span>
          <div className={`toggle ${theme === 'dark' ? 'on' : 'off'}`} />
        </button>
      </div>
    </aside>
  );
}
