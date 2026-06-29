import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { createAccount } from '../api/customerApi';

export default function CreateAccountPage() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ customerId: '', accountType: 'SAVINGS', initialDeposit: '' });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(null);
  const [error, setError] = useState('');

  const handleChange = e => setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));

  const handleSubmit = async () => {
    if (!form.customerId || !form.initialDeposit) {
      setError('Please provide Customer ID and Initial Deposit.');
      return;
    }
    setLoading(true); setError(''); setSuccess(null);
    try {
      const payload = {
        customerId: Number(form.customerId),
        accountType: form.accountType,
        initialDeposit: Number(form.initialDeposit)
      };
      const res = await createAccount(payload);
      setSuccess(res.data);
      setForm({ customerId: '', accountType: 'SAVINGS', initialDeposit: '' });
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to create account.');
    } finally { setLoading(false); }
  };

  return (
    <div className="fade-in page-container">
      <div style={{ marginBottom: 24 }}>
        <h1 style={{ fontSize: 22, fontWeight: 700, color: '#0A1628' }}>Open New Account</h1>
        <p style={{ fontSize: 13, color: '#94A3B8' }}>Create a savings or current account for an existing customer.</p>
      </div>

      <div className="grid-cols-form">
        <div className="card">
          {success && (
            <div className="alert alert-success" style={{ margin: '20px 20px 0' }}>
              ✓ Account created successfully! <strong>Account No: {success.accountNumber}</strong>
            </div>
          )}
          {error && <div className="alert alert-error" style={{ margin: '20px 20px 0' }}>⚠️ {error}</div>}

          <div style={{ padding: 24, display: 'flex', flexDirection: 'column', gap: 20 }}>
            <div>
              <label className="label">Customer ID</label>
              <input className="input" name="customerId" type="number" value={form.customerId} onChange={handleChange} placeholder="e.g. 1" />
            </div>
            
            <div>
              <label className="label">Account Type</label>
              <select className="input" name="accountType" value={form.accountType} onChange={handleChange}>
                <option value="SAVINGS">Savings Account</option>
                <option value="CURRENT">Current Account</option>
              </select>
            </div>

            <div>
              <label className="label">Initial Deposit (₹)</label>
              <input className="input" name="initialDeposit" type="number" min="0" value={form.initialDeposit} onChange={handleChange} placeholder="0.00" />
            </div>
          </div>

          <div style={{ padding: '16px 24px', background: '#F8FAFC', borderTop: '1px solid #E2E8F0', display: 'flex', gap: 12, justifyContent: 'flex-end', borderBottomLeftRadius: 12, borderBottomRightRadius: 12 }}>
            <button className="btn btn-outline" onClick={() => navigate('/customers')}>Cancel</button>
            <button className="btn btn-primary" onClick={handleSubmit} disabled={loading}>
              {loading ? 'Processing...' : 'Create Account'}
            </button>
          </div>
        </div>

        </div>
      </div>
        );
}
