import { Menu } from 'lucide-react';
import { useApp } from '../../context/useApp';

function getGreeting() {
  const h = new Date().getHours();
  if (h < 12) return { text: 'Good morning', emoji: '☀️' };
  if (h < 17) return { text: 'Good afternoon', emoji: '🌤️' };
  return { text: 'Good evening', emoji: '🌙' };
}

export default function Topbar({ title, subtitle, onMenuClick }) {
  const { role, summary } = useApp();
  const { text, emoji } = getGreeting();
  const initials = role === 'admin' ? 'AD' : 'VW';

  /* Health indicator: green ≥ 30% savings, yellow 10-30%, red < 10% */
  const rate = summary.totalIncome > 0
    ? ((summary.totalIncome - summary.totalExpenses) / summary.totalIncome) * 100
    : 0;
  const health = rate >= 30 ? { color: 'var(--income)', label: 'On track' }
               : rate >= 10 ? { color: '#f59e0b', label: 'Watch spending' }
               : { color: 'var(--expense)', label: 'Over budget' };

  return (
    <header className="topbar">
      <div className="topbar-left">
        <button className="hamburger-btn" onClick={onMenuClick} aria-label="Open menu">
          <Menu size={20} />
        </button>
        <div className="topbar-greeting">
          <span className="greeting-emoji">{emoji}</span>
          <div>
            <h1>{title}</h1>
            {subtitle && <p>{subtitle}</p>}
          </div>
        </div>
      </div>
      <div className="topbar-right">
        {/* Savings health pill */}
        <div className="health-pill" style={{ '--health-color': health.color }}>
          <span className="health-dot" />
          {health.label}
        </div>
        <div className="avatar" title={`${text} — logged in as ${role}`}>{initials}</div>
      </div>
    </header>
  );
}
