import { useState } from 'react';
import { Search, ArrowUpDown, ArrowUp, ArrowDown, Plus, Trash2, X } from 'lucide-react';
import { useApp } from '../../context/useApp';
import { categoryColors } from '../../data/mockData';

const CATEGORIES = [
  'Income', 'Housing', 'Groceries', 'Entertainment', 'Utilities',
  'Food & Dining', 'Health', 'Shopping', 'Transport', 'Education',
];

function fmt(n) {
  return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', minimumFractionDigits: 2 }).format(Math.abs(n));
}

/* ── Add Transaction Modal ── */
function AddModal({ onClose, onAdd }) {
  const [form, setForm] = useState({
    description: '',
    category: 'Groceries',
    amount: '',
    date: new Date().toISOString().split('T')[0],
    type: 'expense',
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.description || !form.amount) return;
    const amt = parseFloat(form.amount);
    onAdd({
      ...form,
      amount: form.type === 'expense' ? -Math.abs(amt) : Math.abs(amt),
    });
    onClose();
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={e => e.stopPropagation()}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 24 }}>
          <div className="modal-title" style={{ margin: 0 }}>New Transaction</div>
          <button onClick={onClose} style={{ color: 'var(--text-muted)', padding: 4 }} id="btn-close-modal">
            <X size={18} />
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          {/* Type Toggle */}
          <div className="form-group">
            <label className="form-label">Type</label>
            <div className="type-toggle">
              {['income', 'expense'].map(t => (
                <button
                  key={t}
                  type="button"
                  id={`type-${t}`}
                  className={`type-option ${form.type === t ? `selected ${t}` : ''}`}
                  onClick={() => setForm(f => ({ ...f, type: t }))}
                >
                  {t === 'income' ? '↑ Income' : '↓ Expense'}
                </button>
              ))}
            </div>
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="tx-description">Description</label>
            <input
              id="tx-description"
              className="form-input"
              placeholder="e.g. Coffee, Salary..."
              value={form.description}
              onChange={e => setForm(f => ({ ...f, description: e.target.value }))}
              required
            />
          </div>

          <div className="form-row">
            <div className="form-group">
              <label className="form-label" htmlFor="tx-amount">Amount ($)</label>
              <input
                id="tx-amount"
                className="form-input"
                type="number"
                min="0.01"
                step="0.01"
                placeholder="0.00"
                value={form.amount}
                onChange={e => setForm(f => ({ ...f, amount: e.target.value }))}
                required
              />
            </div>
            <div className="form-group">
              <label className="form-label" htmlFor="tx-date">Date</label>
              <input
                id="tx-date"
                className="form-input"
                type="date"
                value={form.date}
                onChange={e => setForm(f => ({ ...f, date: e.target.value }))}
              />
            </div>
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="tx-category">Category</label>
            <select
              id="tx-category"
              className="form-input filter-select"
              style={{ width: '100%' }}
              value={form.category}
              onChange={e => setForm(f => ({ ...f, category: e.target.value }))}
            >
              {CATEGORIES.map(c => <option key={c}>{c}</option>)}
            </select>
          </div>

          <div className="modal-actions">
            <button type="button" className="btn-outline" onClick={onClose} id="btn-cancel">Cancel</button>
            <button type="submit" className="btn-primary" id="btn-add-confirm">Add Transaction</button>
          </div>
        </form>
      </div>
    </div>
  );
}

/* ── Sort Icon ── */
function SortIcon({ field, sortKey, dir }) {
  if (sortKey !== field) return <ArrowUpDown size={12} className="sort-icon" />;
  return dir === 'asc'
    ? <ArrowUp size={12} className="sort-icon" />
    : <ArrowDown size={12} className="sort-icon" />;
}

/* ── Main Component ── */
export default function TransactionList({ compact = false }) {
  const { transactions, addTransaction, deleteTransaction, role } = useApp();
  const [search, setSearch]     = useState('');
  const [filterType, setFilter] = useState('all');
  const [sortKey, setSortKey]   = useState('date');
  const [sortDir, setSortDir]   = useState('desc');
  const [showModal, setModal]   = useState(false);

  const isAdmin = role === 'admin';

  /* Filter */
  const filtered = transactions
    .filter(t => {
      const s = search.toLowerCase();
      const matchSearch = !s || t.description.toLowerCase().includes(s) || t.category.toLowerCase().includes(s);
      const matchType   = filterType === 'all' || t.type === filterType;
      return matchSearch && matchType;
    })
    .sort((a, b) => {
      let av = a[sortKey], bv = b[sortKey];
      if (sortKey === 'amount') { av = Math.abs(av); bv = Math.abs(bv); }
      if (sortKey === 'date')   { av = new Date(av); bv = new Date(bv); }
      if (av < bv) return sortDir === 'asc' ? -1 : 1;
      if (av > bv) return sortDir === 'asc' ? 1 : -1;
      return 0;
    });

  const displayList = compact ? filtered.slice(0, 6) : filtered;

  const toggleSort = (key) => {
    if (sortKey === key) setSortDir(d => d === 'asc' ? 'desc' : 'asc');
    else { setSortKey(key); setSortDir('desc'); }
  };

  const cols = [
    { key: 'date',        label: 'Date' },
    { key: 'description', label: 'Description' },
    { key: 'category',    label: 'Category' },
    { key: 'type',        label: 'Type' },
    { key: 'amount',      label: 'Amount' },
    ...(isAdmin ? [{ key: 'action', label: '' }] : []),
  ];

  return (
    <div className="page-section">
      {showModal && isAdmin && (
        <AddModal onClose={() => setModal(false)} onAdd={addTransaction} />
      )}

      {/* Header */}
      <div className="transactions-header">
        <div>
          <div className="section-title">Transactions</div>
          <div className="section-sub">{filtered.length} of {transactions.length} records</div>
        </div>
        <div className="transactions-controls">
          {/* Search */}
          <div className="search-box">
            <Search size={14} color="var(--text-muted)" />
            <input
              id="tx-search"
              placeholder="Search transactions..."
              value={search}
              onChange={e => setSearch(e.target.value)}
            />
          </div>

          {/* Filter */}
          <select
            id="tx-filter-type"
            className="filter-select"
            value={filterType}
            onChange={e => setFilter(e.target.value)}
          >
            <option value="all">All Types</option>
            <option value="income">Income</option>
            <option value="expense">Expense</option>
          </select>

          {/* Add button (Admin only) */}
          {isAdmin && (
            <button
              id="btn-add-transaction"
              className="add-tx-btn"
              onClick={() => setModal(true)}
            >
              <Plus size={15} />
              Add Transaction
            </button>
          )}
        </div>
      </div>

      {/* Table */}
      <div className="tx-table-wrap">
        <table className="tx-table" id="transactions-table">
          <thead>
            <tr>
              {cols.map(col => (
                <th
                  key={col.key}
                  className={sortKey === col.key ? 'sorted' : ''}
                  onClick={() => col.key !== 'action' && toggleSort(col.key)}
                >
                  {col.label}
                  {col.key !== 'action' && (
                    <SortIcon field={col.key} sortKey={sortKey} dir={sortDir} />
                  )}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {displayList.length === 0 ? (
              <tr>
                <td colSpan={cols.length}>
                  <div className="empty-state">
                    <p>No transactions found.</p>
                  </div>
                </td>
              </tr>
            ) : (
              displayList.map(tx => {
                const dot = categoryColors[tx.category] || '#8b949e';
                return (
                  <tr key={tx.id}>
                    <td>{new Date(tx.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</td>
                    <td className="desc">{tx.description}</td>
                    <td>
                      <span className="category-chip">
                        <span style={{ width: 7, height: 7, borderRadius: '50%', background: dot, display: 'inline-block' }} />
                        {tx.category}
                      </span>
                    </td>
                    <td>
                      <span className={`type-badge ${tx.type}`}>{tx.type}</span>
                    </td>
                    <td className={`amount-cell ${tx.type}`}>
                      {tx.type === 'income' ? '+' : '-'}{fmt(tx.amount)}
                    </td>
                    {isAdmin && (
                      <td>
                        <button
                          className="del-btn"
                          id={`btn-delete-${tx.id}`}
                          title="Delete transaction"
                          onClick={() => deleteTransaction(tx.id)}
                        >
                          <Trash2 size={14} />
                        </button>
                      </td>
                    )}
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
