import { useState, useEffect } from 'react';
import { getAllTransactions } from '../api/transactionApi';

export default function TransactionsPage() {
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('ALL');
  const [search, setSearch] = useState('');

  useEffect(() => {
    getAllTransactions()
      .then(res => setTransactions(res.data || []))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  const filtered = transactions.filter(t => {
    if (filter !== 'ALL' && t.transactionType !== filter) return false;
    if (search && !t.fromAccountNumber?.toLowerCase().includes(search.toLowerCase()) && !t.toAccountNumber?.toLowerCase().includes(search.toLowerCase())) return false;
    return true;
  });

  const fmt = (n) => Number(n).toLocaleString('en-IN');

  return (
    <div className="fade-in page-container">
      <div className="header-flex">
        <div>
          <h1 style={{ fontSize: 22, fontWeight: 700, color: '#0A1628' }}>Transactions Ledger</h1>
          <p style={{ fontSize: 13, color: '#94A3B8' }}>System-wide transaction history</p>
        </div>
      </div>

      <div className="card">
        <div style={{ padding: '16px 20px', borderBottom: '1px solid #E2E8F0', background: '#F8FAFC', borderTopLeftRadius: 12, borderTopRightRadius: 12, display: 'flex', gap: 16 }}>
          <input className="input" placeholder="🔍 Search account number..." value={search} onChange={e => setSearch(e.target.value)} style={{ maxWidth: 300, background: '#fff' }} />
          <select className="input" value={filter} onChange={e => setFilter(e.target.value)} style={{ width: 160, background: '#fff' }}>
            <option value="ALL">All Types</option>
            <option value="DEPOSIT">Deposit</option>
            <option value="WITHDRAW">Withdraw</option>
            <option value="TRANSFER">Transfer</option>
          </select>
        </div>
        
        <div className="table-responsive">
          <table className="table">
          <thead><tr>
            <th>Date & Time</th>
            <th>Type</th>
            <th>From Account</th>
            <th>To Account</th>
            <th>Amount</th>
            <th>Status</th>
            <th>Description</th>
          </tr></thead>
          <tbody>
            {loading ? (
              <tr><td colSpan={7} style={{ padding: 40, textAlign: 'center', color: '#94A3B8' }}>Loading...</td></tr>
            ) : filtered.length === 0 ? (
              <tr><td colSpan={7} style={{ padding: 40, textAlign: 'center', color: '#94A3B8' }}>No transactions found.</td></tr>
            ) : filtered.map(t => (
              <tr key={t.transactionId}>
                <td style={{ fontSize: 12, color: '#64748B' }}>{new Date(t.transactionDate).toLocaleString('en-IN')}</td>
                <td><span className={`badge ${t.transactionType === 'DEPOSIT' ? 'badge-info' : t.transactionType === 'TRANSFER' ? 'badge-purple' : 'badge-warn'}`}>{t.transactionType}</span></td>
                <td style={{ fontFamily: 'monospace', fontSize: 12, color: '#0A1628' }}>{t.fromAccountNumber || '—'}</td>
                <td style={{ fontFamily: 'monospace', fontSize: 12, color: '#0A1628' }}>{t.toAccountNumber || '—'}</td>
                <td style={{ fontWeight: 600, color: t.transactionType === 'DEPOSIT' ? '#10B981' : '#EF4444' }}>{t.transactionType === 'DEPOSIT' ? '+' : '−'}₹{fmt(t.amount)}</td>
                <td><span className={`badge ${t.status === 'SUCCESS' ? 'badge-success' : 'badge-error'}`}>{t.status}</span></td>
                <td style={{ fontSize: 12, color: '#64748B' }}>{t.description || '—'}</td>
              </tr>
            ))}
          </tbody>
        </table>
        </div>
      </div>
    </div>
  );
}
