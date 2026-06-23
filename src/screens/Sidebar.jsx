// PackQ sidebar — logo, nav, plan meter, user row. Shared across app screens.
function Sidebar({ active = 'Box Types' }) {
  const { NavItem, ProgressBar, Avatar } = window.PackQDesignSystem_f54bd0;
  const I = window.PQIcons;
  const nav = [
    ['Dashboard', I.Home], ['Projects', I.Folder], ['Templates', I.Template],
    ['Box Types', I.Box], ['Designs', I.Image], ['3D Renders', I.Cube], ['Orders', I.Orders],
  ];
  const nav2 = [['Team', I.Team], ['Settings', I.Settings]];

  return (
    <aside style={{
      width: 'var(--sidebar-width)', flex: 'none', height: '100%',
      background: 'var(--bg-secondary)', borderRight: '1px solid var(--border-default)',
      display: 'flex', flexDirection: 'column',
    }}>
      {/* logo */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 11, padding: '20px 20px 18px', borderBottom: '1px solid var(--border-subtle)' }}>
        <img src="/assets/logo/packq-mark.svg" width="30" height="30" alt="" />
        <span style={{ fontSize: 20, fontWeight: 600, letterSpacing: '-0.01em' }}>PackQ</span>
      </div>

      {/* nav */}
      <nav style={{ padding: '14px 0', flex: 1, overflowY: 'auto' }}>
        {nav.map(([label, Ico]) => (
          <NavItem key={label} active={active === label} icon={<Ico size={18} />}>{label}</NavItem>
        ))}
        <div style={{ height: 1, background: 'var(--border-subtle)', margin: '12px 16px' }} />
        {nav2.map(([label, Ico]) => (
          <NavItem key={label} active={active === label} icon={<Ico size={18} />}>{label}</NavItem>
        ))}
      </nav>

      {/* plan card */}
      <div style={{ margin: '0 14px 12px', padding: 16, background: 'var(--bg-card)', border: '1px solid var(--border-default)', borderRadius: 'var(--radius-md)' }}>
        <div style={{ fontSize: 14, fontWeight: 600 }}>Pro Plan</div>
        <div style={{ fontSize: 12, color: 'var(--text-secondary)', margin: '2px 0 12px' }}>Renews on Aug 12, 2024</div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 14 }}>
          <ProgressBar value={75} />
          <span style={{ fontSize: 12, color: 'var(--text-secondary)', flex: 'none' }}>75%</span>
        </div>
        <button style={{
          width: '100%', height: 38, border: 'none', borderRadius: 'var(--radius-sm)',
          background: 'var(--accent-blue)', color: '#fff', fontWeight: 500, fontSize: 14,
          fontFamily: 'var(--font-ui)', cursor: 'pointer',
        }}>Upgrade Plan</button>
      </div>

      {/* user row */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 11, padding: '12px 16px', borderTop: '1px solid var(--border-subtle)' }}>
        <Avatar initials="JD" size={36} />
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ fontSize: 13, fontWeight: 500 }}>John Doe</div>
          <div style={{ fontSize: 11, color: 'var(--text-secondary)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>johndoe@example.com</div>
        </div>
        <window.PQIcons.ChevRight size={16} style={{ color: 'var(--text-secondary)' }} />
      </div>
    </aside>
  );
}
window.Sidebar = Sidebar;
