import { useState, useEffect, useRef } from 'react';
import { Wallet, TrendingUp, TrendingDown } from 'lucide-react';
import { useApp } from '../../context/useApp';

/* Count-up animation hook — no synchronous setState inside effect */
function useCountUp(target, duration = 900) {
  const [value, setValue] = useState(0);
  const startRef = useRef(null);
  const rafRef   = useRef(null);

  useEffect(() => {
    startRef.current = Date.now();
    const snapshot = target;

    const tick = () => {
      const elapsed  = Date.now() - startRef.current;
      const progress = Math.min(elapsed / duration, 1);
      const eased    = 1 - Math.pow(1 - progress, 3);
      setValue(Math.round(eased * snapshot));
      if (progress < 1) {
        rafRef.current = requestAnimationFrame(tick);
      }
    };

    rafRef.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafRef.current);
  }, [target, duration]);

  return value;
}

function StatCard({ id, type, icon, label, rawValue, valueClass, change, changeClass, arrow }) {
  const animated = useCountUp(rawValue);
  const display = new Intl.NumberFormat('en-US', {
    style: 'currency', currency: 'USD', maximumFractionDigits: 0,
  }).format(animated);

  return (
    <div id={id} className={`glass-card summary-card ${type}`}>
      <div className={`card-icon-wrap ${type}`}>{icon}</div>
      <div className="card-label">{label}</div>
      <div className={`card-value ${valueClass}`}>{display}</div>
      <div className={`card-change ${changeClass}`}>
        <span>{arrow}</span>
        <span>{change}</span>
      </div>
    </div>
  );
}

export default function SummaryCards() {
  const { summary } = useApp();
  const { balance, totalIncome, totalExpenses } = summary;
  const savingsRate = totalIncome > 0
    ? (((totalIncome - totalExpenses) / totalIncome) * 100).toFixed(0)
    : 0;

  return (
    <div className="summary-grid">
      <StatCard
        id="card-balance" type="balance"
        icon={<Wallet size={20} />}
        label="Total Balance"
        rawValue={balance} valueClass=""
        change={`${savingsRate}% savings rate`} changeClass={savingsRate >= 0 ? 'up' : 'down'} arrow="↑"
      />
      <StatCard
        id="card-income" type="income"
        icon={<TrendingUp size={20} />}
        label="Total Income"
        rawValue={totalIncome} valueClass="income"
        change="This month" changeClass="up" arrow="↑"
      />
      <StatCard
        id="card-expenses" type="expense"
        icon={<TrendingDown size={20} />}
        label="Total Expenses"
        rawValue={totalExpenses} valueClass="expense"
        change={`${((totalExpenses / totalIncome) * 100).toFixed(0)}% of income`}
        changeClass="down" arrow="↓"
      />
    </div>
  );
}