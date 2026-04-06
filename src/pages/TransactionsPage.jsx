import TransactionList from '../components/Transactions/TransactionList';
import Topbar from '../components/Layout/Topbar';

export default function TransactionsPage({ onMenuClick }) {
  return (
    <>
      <Topbar
        title="Transactions"
        subtitle="Manage and review your financial activity"
        onMenuClick={onMenuClick}
      />
      <div className="page-content">
        <TransactionList compact={false} />
      </div>
    </>
  );
}
