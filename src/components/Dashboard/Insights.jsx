import { useApp } from '../../context/useApp';
import { balanceTrend } from '../../data/mockData';

function fmt(n) {
  return new Intl.NumberFormat('en-US', {
    style: 'currency', currency: 'USD', maximumFractionDigits: 0,
  }).format(n);
}

function StatBar({ label, value, max, color }) {
  const pct = Math.min((value / max) * 100, 100);
  return (
    <div className="stat-bar-item">
      <div className="stat-bar-header">
        <span className="stat-bar-label">{label}</span>
        <span className="stat-bar-value" style={{ color }}>{fmt(value)}</span>
      </div>
      <div className="stat-bar-track">
        <div className="stat-bar-fill" style={{ width: `${pct}%`, background: color }} />
      </div>
    </div>
  );
}

export default function Insights() {
  const { transactions, summary } = useApp();
  const { totalIncome, totalExpenses } = summary;

  const expenses = transactions.filter(t => t.type === 'expense');
  const byCategory = expenses.reduce((acc, t) => {
    acc[t.category] = (acc[t.category] || 0) + Math.abs(t.amount);
    return acc;
  }, {});
  const top3 = Object.entries(byCategory).sort((a, b) => b[1] - a[1]).slice(0, 3);
  const savingsRate = totalIncome > 0
    ? (((totalIncome - totalExpenses) / totalIncome) * 100).toFixed(1)
    : 0;

  // Monthly comparison using balanceTrend mock data
  const currentMonth = balanceTrend[balanceTrend.length - 1];
  const prevMonth    = balanceTrend[balanceTrend.length - 2];
  const incomeDiff   = prevMonth.income  > 0 ? (((currentMonth.income   - prevMonth.income)   / prevMonth.income)   * 100).toFixed(1) : 0;
  const expenseDiff  = prevMonth.expenses > 0 ? (((currentMonth.expenses - prevMonth.expenses) / prevMonth.expenses) * 100).toFixed(1) : 0;

  return (
    <div className="insights-strip glass-card">
      {/* Savings rate */}
      <div className="insight-stat">
        <div className="insight-stat-label">Savings Rate</div>
        <div className="insight-stat-value" style={{
          color: savingsRate >= 30 ? 'var(--income)' : savingsRate >= 10 ? '#f59e0b' : 'var(--expense)',
        }}>
          {savingsRate}%
        </div>
        <div className="insight-stat-sub">of income saved</div>
      </div>

      <div className="insight-divider" />

      {/* Top spending categories */}
      <div className="insight-bars" style={{ flex: 1 }}>
        <div className="insight-stat-label" style={{ marginBottom: 10 }}>Top Spending Categories</div>
        {top3.map(([cat, val]) => (
          <StatBar key={cat} label={cat} value={val} max={totalExpenses} color="var(--accent-light)" />
        ))}
      </div>

      <div className="insight-divider" />

      {/* Monthly comparison */}
      <div className="insight-stat">
        <div className="insight-stat-label">vs Last Month ({prevMonth.month})</div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8, marginTop: 6 }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 16 }}>
            <span style={{ fontSize: 12, color: 'var(--text-secondary)' }}>Income</span>
            <span style={{
              fontSize: 13, fontWeight: 700,
              color: incomeDiff >= 0 ? 'var(--income)' : 'var(--expense)',
            }}>
              {incomeDiff >= 0 ? '↑' : '↓'} {Math.abs(incomeDiff)}%
            </span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 16 }}>
            <span style={{ fontSize: 12, color: 'var(--text-secondary)' }}>Expenses</span>
            <span style={{
              fontSize: 13, fontWeight: 700,
              color: expenseDiff <= 0 ? 'var(--income)' : 'var(--expense)',
            }}>
              {expenseDiff >= 0 ? '↑' : '↓'} {Math.abs(expenseDiff)}%
            </span>
          </div>
        </div>
        <div className="insight-stat-sub" style={{ marginTop: 8 }}>
          {currentMonth.month} vs {prevMonth.month}
        </div>
      </div>

      <div className="insight-divider" />

      {/* Transactions count */}
      <div className="insight-stat">
        <div className="insight-stat-label">This Month</div>
        <div className="insight-stat-value" style={{ color: 'var(--text-primary)' }}>
          {transactions.length}
        </div>
        <div className="insight-stat-sub">total transactions</div>
      </div>
    </div>
  );
}
