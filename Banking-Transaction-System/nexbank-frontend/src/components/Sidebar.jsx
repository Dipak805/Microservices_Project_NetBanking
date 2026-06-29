import { useNavigate, useLocation } from 'react-router-dom';

const NAV = [
  { section: 'Main', items: [
    { path: '/', icon: '📊', label: 'Dashboard' },
    { path: '/customers', icon: '👥', label: 'Customers' },
    { path: '/transactions', icon: '📋', label: 'Transactions' },
  ]},
  { section: 'Operations', items: [
    { path: '/deposit', icon: '⬇️', label: 'Deposit' },
    { path: '/withdraw', icon: '⬆️', label: 'Withdraw' },
    { path: '/transfer', icon: '🔄', label: 'Transfer' },
  ]},
  { section: 'Account', items: [
    { path: '/create-account', icon: '🏦', label: 'Open Account' },
  ]},
];

function NavItem({ path, icon, label }) {
  const navigate = useNavigate();
  const loc = useLocation();
  const active = loc.pathname === path || (path !== '/' && loc.pathname.startsWith(path));

  return (
    <button onClick={() => navigate(path)} style={{
      display: 'flex', alignItems: 'center', gap: 10,
      padding: '11px 14px', borderRadius: 8, width: '100%', textAlign: 'left',
      color: active ? '#fff' : 'rgba(255,255,255,0.55)',
      background: active ? 'linear-gradient(135deg, rgba(108,99,255,0.25), rgba(108,99,255,0.1))' : 'transparent',
      border: 'none', cursor: 'pointer', fontSize: 13.5, fontWeight: active ? 600 : 500,
      borderLeft: active ? '3px solid #6C63FF' : '3px solid transparent',
      transition: 'all 0.2s', fontFamily: 'inherit', marginBottom: 2,
    }}>
      <span style={{ fontSize: 16, width: 22, textAlign: 'center' }}>{icon}</span>
      {label}
      {active && <span style={{ marginLeft: 'auto', width: 6, height: 6, borderRadius: '50%', background: '#6C63FF', boxShadow: '0 0 8px rgba(108,99,255,0.6)' }} />}
    </button>
  );
}

export default function Sidebar() {
  return (
    <aside style={{
      width: 260, minWidth: 260, position: 'fixed', top: 0, left: 0, bottom: 0, zIndex: 100,
      background: 'linear-gradient(180deg, #0A1628 0%, #0F1F3D 50%, #0A1628 100%)',
      display: 'flex', flexDirection: 'column',
      borderRight: '1px solid rgba(255,255,255,0.05)',
    }}>
      {/* Logo */}
      <div style={{ padding: '28px 22px 24px', borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
    <div
  style={{
    padding: "28px 22px 24px",
    borderBottom: "1px solid rgba(255,255,255,0.06)",
  }}
>
  <div
    style={{
      display: "flex",
      alignItems: "center",
      gap: 12,
    }}
  >
    <div
      style={{
        width: 40,
        height: 40,
        borderRadius: 10,
        background: "linear-gradient(135deg, #6C63FF, #00D2FF)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        boxShadow: "0 4px 12px rgba(108,99,255,0.3)",
        overflow: "hidden",
      }}
    ><img
        src="/chiplanay-bank-8469480.svg"   // तुमच्या image चा path
        alt="Logo"
        style={{
          width: "100%",
          height: "100%",
          objectFit: "cover",
          borderRadius: "10px",
        }}
      />
    </div>
  </div>
</div>
<div>          <div style={{ fontSize: 18, fontWeight: 700, color: '#fff', letterSpacing: 0.5 }}>NexBank</div>
            <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.4)', letterSpacing: 0.3 }}>NET BANKING</div>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav style={{ padding: '16px 12px', flex: 1, overflowY: 'auto' }}>
        {NAV.map(({ section, items }) => (
          <div key={section}>
            <div style={{ fontSize: 10, fontWeight: 700, letterSpacing: 1.5, color: 'rgba(255,255,255,0.25)', textTransform: 'uppercase', padding: '16px 14px 8px' }}>
              {section}
            </div>
            {items.map(item => <NavItem key={item.path} {...item} />)}
          </div>
        ))}
      </nav>
    </aside>
  );
}
