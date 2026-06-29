import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { getAllCustomers, deleteCustomer } from '../api/customerApi';

export default function CustomerListPage() {
  const navigate = useNavigate();
  const [customers, setCustomers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [search, setSearch] = useState('');

  useEffect(() => {
    fetchCustomers();
  }, []);

  const fetchCustomers = async () => {
    try {
      setLoading(true);
      const res = await getAllCustomers();
      setCustomers(res.data || []);
    } catch (err) {
      setError('Failed to load customers.');
    } finally { setLoading(false); }
  };

  const filtered = customers.filter(c => 
    `${c.firstName} ${c.lastName} ${c.email} ${c.phone}`.toLowerCase().includes(search.toLowerCase())
  );

  const handleDelete = async (id, e) => {
    e.stopPropagation();
    if (!window.confirm('Are you sure you want to deactivate this customer?')) return;
    try {
      await deleteCustomer(id);
      fetchCustomers(); // Refresh the list
    } catch (err) {
      alert('Delete failed: ' + (err.response?.data?.message || err.message));
    }
  };

  return (
    <div className="fade-in page-container">
      <div className="header-flex">
        <div>
          <h1 style={{ fontSize: 22, fontWeight: 700, color: '#0A1628' }}>Customers</h1>
          <p style={{ fontSize: 13, color: '#94A3B8' }}>Manage customer profiles and accounts</p>
        </div>
        <button className="btn btn-primary" onClick={() => navigate('/customers/new')}>+ New Customer</button>
      </div>

      {error && <div className="alert alert-error" style={{ marginBottom: 20 }}>⚠️ {error}</div>}

      <div className="card">
        <div style={{ padding: '16px 20px', borderBottom: '1px solid #E2E8F0', background: '#F8FAFC', borderTopLeftRadius: 12, borderTopRightRadius: 12 }}>
          <input className="input" placeholder="🔍 Search by name, email or phone..." value={search} onChange={e => setSearch(e.target.value)} style={{ maxWidth: 300, background: '#fff' }} />
        </div>
        
        <div className="table-responsive">
          <table className="table">
            <thead><tr>
              <th>Customer ID</th>
              <th>Name</th>
              <th>Contact Info</th>
              <th>Location</th>
              <th>Status</th>
              <th style={{ textAlign: 'right' }}>Actions</th>
            </tr></thead>
            <tbody>
              {loading ? (
                <tr><td colSpan={6} style={{ padding: 40, textAlign: 'center', color: '#94A3B8' }}>Loading...</td></tr>
              ) : filtered.length === 0 ? (
                <tr><td colSpan={6} style={{ padding: 40, textAlign: 'center', color: '#94A3B8' }}>No customers found.</td></tr>
              ) : filtered.map(c => (
                <tr key={c.customerId} onClick={() => navigate(`/customers/${c.customerId}`)}>
                  <td style={{ fontWeight: 600, color: '#64748B' }}>#{c.customerId}</td>
                  <td>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                      <div className="avatar">{c.firstName?.[0]}{c.lastName?.[0]}</div>
                      <div style={{ fontWeight: 600, color: '#0A1628' }}>{c.firstName} {c.lastName}</div>
                    </div>
                  </td>
                  <td>
                    <div style={{ fontSize: 13, color: '#0A1628' }}>{c.email}</div>
                    <div style={{ fontSize: 12, color: '#64748B' }}>{c.phone}</div>
                  </td>
                  <td style={{ color: '#64748B' }}>{c.city ? `${c.city}, ${c.state}` : '—'}</td>
                  <td><span className={`badge ${c.status === 'ACTIVE' ? 'badge-success' : 'badge-error'}`}>{c.status}</span></td>
                  <td style={{ textAlign: 'right' }}>
                    <button className="btn btn-outline" style={{ padding: '4px 10px', fontSize: 12, color: '#EF4444', borderColor: '#FECACA' }} onClick={(e) => handleDelete(c.customerId, e)}>Deactivate</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
