import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { createCustomer } from '../api/customerApi';

export default function AddCustomerPage() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    firstName: '', lastName: '', email: '', phone: '',
    address: '', city: '', state: '', pincode: ''
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e) => setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));

  const handleSubmit = async () => {
    if (!form.firstName || !form.lastName || !form.email || !form.phone) {
      setError('Name, Email, and Phone are required.'); return;
    }
    setLoading(true); setError('');
    try {
      const res = await createCustomer(form);
      navigate(`/customers/${res.data.customerId}`);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to create customer.');
    } finally { setLoading(false); }
  };

  return (
    <div className="fade-in page-container">
      <div style={{ marginBottom: 24, display: 'flex', alignItems: 'center', gap: 8 }}>
        <span style={{ fontSize: 14, color: '#64748B', cursor: 'pointer', fontWeight: 500 }} onClick={() => navigate('/customers')}>Customers</span>
        <span style={{ color: '#CBD5E1' }}>/</span>
        <span style={{ fontSize: 14, color: '#0A1628', fontWeight: 600 }}>New Customer</span>
      </div>

      <div className="card" style={{ maxWidth: 800 }}>
        <div style={{ padding: '20px 24px', borderBottom: '1px solid #E2E8F0' }}>
          <div style={{ fontSize: 16, fontWeight: 600, color: '#0A1628' }}>Customer Profile Details</div>
          <div style={{ fontSize: 12, color: '#94A3B8' }}>Enter the personal information to register a new customer.</div>
        </div>

        {error && <div className="alert alert-error" style={{ margin: '20px 24px 0' }}>⚠️ {error}</div>}

        <div className="grid-cols-2" style={{ padding: 24 }}>
          <div><label className="label">First Name *</label><input className="input" name="firstName" value={form.firstName} onChange={handleChange} placeholder="John" /></div>
          <div><label className="label">Last Name *</label><input className="input" name="lastName" value={form.lastName} onChange={handleChange} placeholder="Doe" /></div>
          <div><label className="label">Email Address *</label><input className="input" type="email" name="email" value={form.email} onChange={handleChange} placeholder="john.doe@example.com" /></div>
          <div><label className="label">Phone Number *</label><input className="input" name="phone" value={form.phone} onChange={handleChange} placeholder="+91 9876543210" /></div>
          <div style={{ gridColumn: '1 / -1' }}><label className="label">Street Address</label><input className="input" name="address" value={form.address} onChange={handleChange} placeholder="123 Banking St, Financial District" /></div>
          <div><label className="label">City</label><input className="input" name="city" value={form.city} onChange={handleChange} placeholder="Mumbai" /></div>
          <div><label className="label">State</label><input className="input" name="state" value={form.state} onChange={handleChange} placeholder="Maharashtra" /></div>
          <div><label className="label">Pincode</label><input className="input" name="pincode" value={form.pincode} onChange={handleChange} placeholder="400001" /></div>
        </div>

        <div style={{ padding: '16px 24px', background: '#F8FAFC', borderTop: '1px solid #E2E8F0', display: 'flex', gap: 12, justifyContent: 'flex-end', borderBottomLeftRadius: 12, borderBottomRightRadius: 12 }}>
          <button className="btn btn-outline" onClick={() => navigate('/customers')}>Cancel</button>
          <button className="btn btn-primary" onClick={handleSubmit} disabled={loading}>
            {loading ? 'Creating...' : 'Register Customer'}
          </button>
        </div>
      </div>
    </div>
  );
}
