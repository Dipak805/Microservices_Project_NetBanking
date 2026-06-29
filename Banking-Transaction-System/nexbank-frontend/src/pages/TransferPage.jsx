import { useState } from 'react';
import { transfer } from '../api/transactionApi';

export default function TransferPage() {
  const [form, setForm] = useState({ fromAccountNumber: '', toAccountNumber: '', amount: '', description: '' });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(null);
  const [error, setError] = useState('');

  const handleChange = (e) => setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));

  const handleSubmit = async () => {
    if (!form.fromAccountNumber || !form.toAccountNumber || !form.amount) {
      setError('Source, Destination and Amount are required.'); return;
    }
    setLoading(true); setError(''); setSuccess(null);
    try {
      const payload = {
        fromAccountNumber: form.fromAccountNumber,
        toAccountNumber: form.toAccountNumber,
        amount: Number(form.amount),
        description: form.description
      };
      const res = await transfer(payload);
      setSuccess(res.data);
      setForm({ fromAccountNumber: '', toAccountNumber: '', amount: '', description: '' });
    } catch (err) {
      setError(err.response?.data?.message || 'Transfer failed.');
    } finally { setLoading(false); }
  };

  return (
    <div className="fade-in page-container">
      <div style={{ marginBottom: 24 }}>
        <h1 style={{ fontSize: 22, fontWeight: 700, color: '#0A1628' }}>Transfer Funds</h1>
        <p style={{ fontSize: 13, color: '#94A3B8' }}>Move funds between accounts.</p>
      </div>

      <div className="grid-cols-form">
        <div className="card">
          {success && (
            <div className="alert alert-success" style={{ margin: '20px 20px 0' }}>
              ✓ Transfer successful! New Balance: <strong>₹{Number(success.balanceAfterTransaction).toLocaleString('en-IN')}</strong>
            </div>
          )}
          {error && <div className="alert alert-error" style={{ margin: '20px 20px 0' }}>⚠️ {error}</div>}

          <div style={{ padding: 24, display: 'flex', flexDirection: 'column', gap: 20 }}>
            <div className="grid-cols-2">
              <div><label className="label">From Account (Sender)</label><input className="input" name="fromAccountNumber" value={form.fromAccountNumber} onChange={handleChange} placeholder="e.g. BANK123" /></div>
              <div><label className="label">To Account (Receiver)</label><input className="input" name="toAccountNumber" value={form.toAccountNumber} onChange={handleChange} placeholder="e.g. BANK456" /></div>
            </div>
            <div><label className="label">Amount (₹)</label><input className="input" type="number" min="1" name="amount" value={form.amount} onChange={handleChange} placeholder="0.00" /></div>
            <div><label className="label">Transfer Description (Optional)</label><input className="input" name="description" value={form.description} onChange={handleChange} placeholder="e.g. Rent payment" /></div>
          </div>

          <div style={{ padding: '16px 24px', background: '#F8FAFC', borderTop: '1px solid #E2E8F0', display: 'flex', gap: 12, justifyContent: 'flex-end', borderBottomLeftRadius: 12, borderBottomRightRadius: 12 }}>
            <button className="btn btn-outline" onClick={() => { setForm({ fromAccountNumber: '', toAccountNumber: '', amount: '', description: '' }); setError(''); setSuccess(null); }}>Clear</button>
            <button className="btn btn-primary" style={{ background: '#7C3AED' }} onClick={handleSubmit} disabled={loading}>{loading ? 'Processing...' : 'Transfer Now'}</button>
          </div>
        </div>
      </div>
    </div>
  );
}
