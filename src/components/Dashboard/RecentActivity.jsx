import { useApp } from '../../context/useApp';
import { categoryColors } from '../../data/mockData';
import { ArrowUpRight, ArrowDownRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

function fmt(n) {
  return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', minimumFractionDigits: 0 }).format(Math.abs(n));
}

export default function RecentActivity() {
  const { transactions } = useApp();
  const navigate = useNavigate();

  const recent = [...transactions]
    .sort((a, b) => new Date(b.date) - new Date(a.date))
    .slice(0, 6);

  return (
    <div className="recent-activity">
      <div className="transactions-header" style={{ marginBottom: 16 }}>
        <div>
          <div className="section-title">Recent Activity</div>
          <div className="section-sub">Your latest transactions</div>
        </div>
        <button
          className="view-all-btn"
          id="btn-view-all"
          onClick={() => navigate('/transactions')}
        >
          View all →
        </button>
      </div>

      <div className="activity-feed glass-card">
        {recent.map((tx, i) => {
          const dot = categoryColors[tx.category] || '#8b949e';
          const isIncome = tx.type === 'income';
          return (
            <div key={tx.id} className="activity-row" style={{ animationDelay: `${i * 60}ms` }}>
              {/* Category dot & icon */}
              <div className="activity-icon" style={{ background: `${dot}22`, color: dot }}>
                {isIncome
                  ? <ArrowUpRight size={15} />
                  : <ArrowDownRight size={15} />}
              </div>

              {/* Description + category */}
              <div className="activity-info">
                <span className="activity-desc">{tx.description}</span>
                <span className="activity-cat">{tx.category}</span>
              </div>

              {/* Date */}
              <span className="activity-date">
                {new Date(tx.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
              </span>

              {/* Amount */}
              <span className={`activity-amount ${tx.type}`}>
                {isIncome ? '+' : '-'}{fmt(tx.amount)}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
