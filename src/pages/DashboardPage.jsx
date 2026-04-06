import SummaryCards from '../components/Dashboard/SummaryCards';
import Charts from '../components/Dashboard/Charts';
import Insights from '../components/Dashboard/Insights';
import RecentActivity from '../components/Dashboard/RecentActivity';
import Topbar from '../components/Layout/Topbar';

export default function DashboardPage({ onMenuClick }) {
  const today = new Date().toLocaleDateString('en-US', {
    weekday: 'long', month: 'long', day: 'numeric', year: 'numeric',
  });

  return (
    <>
      <Topbar title="Financial Overview" subtitle={today} onMenuClick={onMenuClick} />
      <div className="page-content">
        <SummaryCards />
        <Insights />
        <Charts />
        <RecentActivity />
      </div>
    </>
  );
}
