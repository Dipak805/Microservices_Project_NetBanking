import { useState } from 'react';
import { withdraw } from '../api/transactionApi';

export default function WithdrawPage() {
  const [form, setForm] = useState({ accountNumber: '', amount: '', description: '' });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(null);
  const [error, setError] = useState('');

  const handleChange = (e) => setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));

  const handleSubmit = async () => {
    if (!form.accountNumber || !form.amount) { setError('Account Number and Amount are required.'); return; }
    setLoading(true); setError(''); setSuccess(null);
    try {
      const payload = { accountNumber: form.accountNumber, amount: Number(form.amount), description: form.description };
      const res = await withdraw(payload);
      setSuccess(res.data);
      setForm({ accountNumber: '', amount: '', description: '' });
    } catch (err) {
      setError(err.response?.data?.message || 'Withdrawal failed. Check balance.');
    } finally { setLoading(false); }
  };

  return (
    <div className="fade-in page-container">
      <div style={{ marginBottom: 24 }}>
        <h1 style={{ fontSize: 22, fontWeight: 700, color: '#0A1628' }}>Withdraw Funds</h1>
        <p style={{ fontSize: 13, color: '#94A3B8' }}>Debit funds from an account.</p>
      </div>

      <div className="grid-cols-form">
        <div className="card">
          {success && (
            <div className="alert alert-success" style={{ margin: '20px 20px 0' }}>
              ✓ Withdrawal successful! New Balance: <strong>₹{Number(success.balanceAfterTransaction).toLocaleString('en-IN')}</strong>
            </div>
          )}
          {error && <div className="alert alert-error" style={{ margin: '20px 20px 0' }}>⚠️ {error}</div>}

          <div style={{ padding: 24, display: 'flex', flexDirection: 'column', gap: 20 }}>
            <div><label className="label">Account Number</label><input className="input" name="accountNumber" value={form.accountNumber} onChange={handleChange} placeholder="e.g. BANK202606281234" /></div>
            <div><label className="label">Amount (₹)</label><input className="input" type="number" min="1" name="amount" value={form.amount} onChange={handleChange} placeholder="0.00" /></div>
            <div><label className="label">Description (Optional)</label><input className="input" name="description" value={form.description} onChange={handleChange} placeholder="e.g. ATM Withdrawal" /></div>
          </div>

          <div style={{ padding: '16px 24px', background: '#F8FAFC', borderTop: '1px solid #E2E8F0', display: 'flex', gap: 12, justifyContent: 'flex-end', borderBottomLeftRadius: 12, borderBottomRightRadius: 12 }}>
            <button className="btn btn-outline" onClick={() => { setForm({ accountNumber: '', amount: '', description: '' }); setError(''); setSuccess(null); }}>Clear</button>
            <button className="btn btn-primary" style={{ background: '#F59E0B' }} onClick={handleSubmit} disabled={loading}>{loading ? 'Processing...' : 'Withdraw Now'}</button>
          </div>
        </div>
      </div>
    </div>
  );
}
