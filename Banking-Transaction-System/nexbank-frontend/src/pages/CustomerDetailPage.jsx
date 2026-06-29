import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getCustomerById } from '../api/customerApi';
import { getTransactionsByCustomer } from '../api/transactionApi';

export default function CustomerDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [customer, setCustomer] = useState(null);
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [custRes, txRes] = await Promise.all([
          getCustomerById(id),
          getTransactionsByCustomer(id).catch(() => ({ data: [] })) // Optional failover
        ]);
        setCustomer(custRes.data);
        setTransactions(txRes.data || []);
      } catch (err) {
        setError(err.response?.data?.message || 'Failed to load customer details.');
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [id]);

  if (loading) return <div style={{ padding: 40, textAlign: 'center', color: '#94A3B8' }}>Loading...</div>;
  if (error) return <div style={{ padding: 28 }}><div className="alert alert-error">⚠️ {error}</div></div>;
  if (!customer) return null;

  const fmt = (n) => Number(n).toLocaleString('en-IN');

  return (
    <div className="fade-in page-container">
      <div style={{ marginBottom: 24, display: 'flex', alignItems: 'center', gap: 8 }}>
        <span style={{ fontSize: 14, color: '#64748B', cursor: 'pointer', fontWeight: 500 }} onClick={() => navigate('/customers')}>Customers</span>
        <span style={{ color: '#CBD5E1' }}>/</span>
        <span style={{ fontSize: 14, color: '#0A1628', fontWeight: 600 }}>{customer.firstName} {customer.lastName}</span>
      </div>

      <div className="grid-profile">
        
        {/* Left Column: Customer Profile & Transactions */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
          {/* Profile Card */}
          <div className="card">
            <div style={{ padding: 24, display: 'flex', gap: 24, alignItems: 'center', borderBottom: '1px solid #E2E8F0' }}>
              <div style={{ width: 80, height: 80, borderRadius: '50%', background: 'linear-gradient(135deg, #6C63FF, #00D2FF)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 28, fontWeight: 700, color: '#fff', boxShadow: '0 4px 12px rgba(108,99,255,0.3)' }}>
                {customer.firstName?.[0]}{customer.lastName?.[0]}
              </div>
              <div>
                <h2 style={{ fontSize: 24, fontWeight: 700, color: '#0A1628', marginBottom: 4 }}>{customer.firstName} {customer.lastName}</h2>
                <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
                  <span className={`badge ${customer.status === 'ACTIVE' ? 'badge-success' : 'badge-error'}`}>{customer.status}</span>
                  <span style={{ fontSize: 13, color: '#64748B' }}>Customer ID: #{customer.customerId}</span>
                </div>
              </div>
            </div>
            <div style={{ padding: 24, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24 }}>
              <div><div className="label">Email Address</div><div style={{ fontSize: 14, color: '#0A1628' }}>{customer.email}</div></div>
              <div><div className="label">Phone Number</div><div style={{ fontSize: 14, color: '#0A1628' }}>{customer.phone}</div></div>
              <div style={{ gridColumn: '1 / -1' }}><div className="label">Address</div><div style={{ fontSize: 14, color: '#0A1628' }}>{[customer.address, customer.city, customer.state, customer.pincode].filter(Boolean).join(', ') || '—'}</div></div>
            </div>
          </div>

          {/* Transactions */}
          <div className="card">
            <div style={{ padding: '16px 24px', borderBottom: '1px solid #E2E8F0' }}>
              <div style={{ fontSize: 15, fontWeight: 600, color: '#0A1628' }}>Recent Transactions</div>
            </div>
            <div className="table-responsive">
              <table className="table">
                <thead><tr>
                  <th>Date</th>
                  <th>Type</th>
                  <th>Account</th>
                  <th>Amount</th>
                  <th>Status</th>
                </tr></thead>
                <tbody>
                  {transactions.length === 0 ? (
                    <tr><td colSpan={5} style={{ padding: 24, textAlign: 'center', color: '#94A3B8' }}>No transactions found for this customer.</td></tr>
                  ) : transactions.map(t => (
                    <tr key={t.transactionId}>
                      <td style={{ fontSize: 12, color: '#64748B' }}>{new Date(t.transactionDate).toLocaleString('en-IN')}</td>
                      <td><span className={`badge ${t.transactionType === 'DEPOSIT' ? 'badge-info' : t.transactionType === 'TRANSFER' ? 'badge-purple' : 'badge-warn'}`}>{t.transactionType}</span></td>
                      <td style={{ fontFamily: 'monospace', fontSize: 12, color: '#64748B' }}>{t.fromAccountNumber || '—'}</td>
                      <td style={{ fontWeight: 600, color: t.transactionType === 'DEPOSIT' ? '#10B981' : '#EF4444' }}>{t.transactionType === 'DEPOSIT' ? '+' : '−'}₹{fmt(t.amount)}</td>
                      <td><span className={`badge ${t.status === 'SUCCESS' ? 'badge-success' : 'badge-error'}`}>{t.status}</span></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Right Column: Bank Accounts */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 4 }}>
            <div style={{ fontSize: 15, fontWeight: 600, color: '#0A1628' }}>Bank Accounts</div>
            <button className="btn btn-outline" style={{ padding: '4px 10px', fontSize: 12 }} onClick={() => navigate('/create-account')}>+ Add</button>
          </div>

          {(!customer.accounts || customer.accounts.length === 0) ? (
            <div className="card" style={{ padding: 24, textAlign: 'center', color: '#94A3B8' }}>No accounts.</div>
          ) : (
            customer.accounts.map(acc => (
              <div key={acc.accountId} className="card" style={{ padding: 20, background: 'linear-gradient(135deg, #0D2B55, #0A1628)', color: '#fff', border: 'none', position: 'relative', overflow: 'hidden' }}>
                {/* Decoration */}
                <div style={{ position: 'absolute', top: -30, right: -30, width: 100, height: 100, borderRadius: '50%', background: 'rgba(255,255,255,0.05)' }} />
                
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 20 }}>
                  <div>
                    <div style={{ fontSize: 11, fontWeight: 600, color: '#F0C850', textTransform: 'uppercase', letterSpacing: 1, marginBottom: 4 }}>{acc.accountType}</div>
                    <div style={{ fontFamily: 'monospace', fontSize: 14, color: 'rgba(255,255,255,0.7)', letterSpacing: 1.5 }}>{acc.accountNumber}</div>
                  </div>
                  <span className={`badge ${acc.status === 'ACTIVE' ? 'badge-success' : 'badge-error'}`} style={{ background: acc.status === 'ACTIVE' ? 'rgba(16,185,129,0.2)' : 'rgba(239,68,68,0.2)', color: acc.status === 'ACTIVE' ? '#34D399' : '#F87171' }}>{acc.status}</span>
                </div>
                
                <div style={{ marginBottom: 20 }}>
                  <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.5)', marginBottom: 2 }}>Available Balance</div>
                  <div style={{ fontSize: 26, fontWeight: 700, letterSpacing: -0.5 }}>₹{fmt(acc.balance)}</div>
                </div>

                <div style={{ display: 'flex', gap: 8 }}>
                  <button className="btn" style={{ flex: 1, background: 'rgba(255,255,255,0.1)', color: '#fff', fontSize: 12, padding: '8px' }} onClick={() => navigate('/deposit')}>Deposit</button>
                  <button className="btn" style={{ flex: 1, background: 'rgba(255,255,255,0.1)', color: '#fff', fontSize: 12, padding: '8px' }} onClick={() => navigate('/withdraw')}>Withdraw</button>
                </div>
              </div>
            ))
          )}
        </div>

      </div>
    </div>
  );
}
