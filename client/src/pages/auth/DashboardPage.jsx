import { useState, useEffect } from 'react';
import { dashboardApi } from '../../api/dashboardApi.js';
import StatCard from '../../components/dashboard/StatCard.jsx';
import RevenueChart from '../../components/dashboard/RevenueChart.jsx';
import ActivityFeed from '../../components/dashboard/ActivityFeed.jsx';
import Skeleton from '../../components/ui/Skeleton.jsx';
import Card from '../../components/ui/Card.jsx';

export default function DashboardPage() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    dashboardApi
      .getOverview()
      .then(setData)
      .catch(() => setData({ stats: [], chartData: [], recentActivity: [] }))
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <Card>
        <Skeleton lines={5} />
      </Card>
    );
  }

  return (
    <div style={{ display: 'grid', gap: '20px' }}>
      <div>
        <h1 style={{ fontSize: '1.65rem', fontWeight: 800 }}>Dashboard NEXORA</h1>
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
          Panoramica in tempo reale di utenti, attività, AI e marketplace.
        </p>
      </div>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))',
          gap: '16px'
        }}
      >
        {(data?.stats || []).map((st) => (
          <StatCard key={st.id} label={st.label} value={st.value} change={st.change} />
        ))}
      </div>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: '16px'
        }}
      >
        <RevenueChart data={data?.chartData || []} />
        <ActivityFeed items={data?.recentActivity || []} />
      </div>
    </div>
  );
}
