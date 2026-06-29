import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { getAllCustomers } from '../api/customerApi';
import { getAllTransactions } from '../api/transactionApi';

export default function DashboardPage() {
  const navigate = useNavigate();
  const [stats, setStats] = useState({ customers: 0, accounts: 0, txnCount: 0, volume: 0 });
  const [recentTxns, setRecentTxns] = useState([]);

  useEffect(() => {
    getAllCustomers().then(res => {
      const custs = res.data || [];
      const totalAccounts = custs.reduce((sum, c) => sum + (c.accounts?.length || 0), 0);
      setStats(prev => ({ ...prev, customers: custs.length, accounts: totalAccounts }));
    }).catch(() => {});

    getAllTransactions().then(res => {
      const txns = res.data || [];
      const vol = txns.reduce((s, t) => s + (Number(t.amount) || 0), 0);
      setStats(prev => ({ ...prev, txnCount: txns.length, volume: vol }));
      setRecentTxns(txns.slice(0, 5));
    }).catch(() => {});
  }, []);

  const fmt = (n) => Number(n).toLocaleString('en-IN');

  const StatCard = ({ label, value, sub, gradient }) => (
    <div className="card fade-in" style={{ padding: 24, position: 'relative', overflow: 'hidden' }}>
      <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 3, background: gradient }} />
      <div style={{ fontSize: 11, fontWeight: 600, color: '#94A3B8', textTransform: 'uppercase', letterSpacing: 0.8, marginBottom: 10 }}>{label}</div>
      <div style={{ fontSize: 28, fontWeight: 800, color: '#0A1628', letterSpacing: -0.5 }}>{value}</div>
      <div style={{ fontSize: 12, color: '#94A3B8', marginTop: 6 }}>{sub}</div>
    </div>
  );

  return (
    <div className="fade-in page-container">
      <div style={{ marginBottom: 24 }}>
        <h1 style={{ fontSize: 22, fontWeight: 700, color: '#0A1628' }}>Dashboard</h1>
        <b><p style={{ fontSize: 16, color: '#94A3B9' }}> Welcome to NexBank </p></b>
      </div>

      <div className="grid-cols-4" style={{ marginBottom: 24 }}>
        <StatCard label="Total Customers" value={fmt(stats.customers)} sub="Active accounts" gradient="linear-gradient(90deg, #6C63FF, #00D2FF)" />
        <StatCard label="Bank Accounts" value={fmt(stats.accounts)} sub="Savings + Current" gradient="linear-gradient(90deg, #F0C850, #F59E0B)" />
        <StatCard label="Transactions" value={fmt(stats.txnCount)} sub={`₹${fmt(stats.volume)} volume`} gradient="linear-gradient(90deg, #10B981, #34D399)" />
        <StatCard label="System Status" value="Online" sub="All services running" gradient="linear-gradient(90deg, #6C63FF, #8B5CF6)" />
      </div>

      <div className="grid-layout-main">
        {/* Recent Transactions */}
        <div className="card">
          <div style={{ padding: '16px 20px', borderBottom: '1px solid #E2E8F0', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div style={{ fontSize: 15, fontWeight: 600, color: '#0A1628' }}>Recent Transactions</div>
            <button className="btn btn-outline" style={{ padding: '6px 14px' }} onClick={() => navigate('/transactions')}>View All</button>
          </div>
          <div className="table-responsive">
            <table className="table">
              <thead><tr>
                {['Account', 'Type', 'Amount', 'Status'].map(h => <th key={h}>{h}</th>)}
              </tr></thead>
              <tbody>
                {recentTxns.length === 0 ? (
                  <tr><td colSpan={4} style={{ padding: 24, color: '#94A3B8', textAlign: 'center' }}>No transactions yet — connect backend to see data</td></tr>
                ) : recentTxns.map(t => (
                  <tr key={t.transactionId}>
                    <td style={{ fontFamily: 'monospace', fontSize: 12, color: '#64748B' }}>{t.fromAccountNumber || '—'}</td>
                    <td><span className={`badge ${t.transactionType === 'DEPOSIT' ? 'badge-info' : t.transactionType === 'TRANSFER' ? 'badge-purple' : 'badge-warn'}`}>{t.transactionType}</span></td>
                    <td style={{ fontWeight: 600, color: t.transactionType === 'DEPOSIT' ? '#10B981' : '#EF4444' }}>
                      {t.transactionType === 'DEPOSIT' ? '+' : '−'}₹{fmt(t.amount)}
                    </td>
                    <td><span className={`badge ${t.status === 'SUCCESS' ? 'badge-success' : 'badge-error'}`}>{t.status}</span></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Quick Actions */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <div className="card" style={{ padding: 20 }}>
            <div style={{ fontSize: 15, fontWeight: 600, color: '#0A1628', marginBottom: 16 }}>Quick Actions</div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))', gap: 10 }}>
              {[
                ['⬇️  Deposit', 'btn-primary', '/deposit'],
                ['⬆️  Withdraw', 'btn-outline', '/withdraw'],
                ['🔄  Transfer', 'btn-gold', '/transfer'],
                ['👤  New Customer', 'btn-outline', '/customers/new'],
                ['🏦  Open Account', 'btn-dark', '/create-account'],
              ].map(([label, cls, path]) => (
                <button key={path} className={`btn ${cls}`} onClick={() => navigate(path)} style={{ width: '100%', padding: '12px 10px' }}>{label}</button>
              ))}
            </div>
          </div>

            </div>
          </div>
        </div>
  );
}
