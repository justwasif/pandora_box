// Screen 1 — Box Types selection.
function BoxSelection({ onPick }) {
  const { SearchInput, Tabs, BoxCard, IconButton, Badge } = window.PackQDesignSystem_f54bd0;
  const I = window.PQIcons;
  const boxes = [
    { id: 'mailer',  name: 'Mailer Box',   desc: 'Perfect for e-commerce and subscription packaging', img: 'box-mailer',  badge: 'Popular', clickable: true },
    { id: 'rigid',   name: 'Rigid Box',    desc: 'Premium packaging for luxury products and gifts',   img: 'box-rigid' },
    { id: 'drawer',  name: 'Drawer Box',   desc: 'Elegant packaging with drawer-style opening',       img: 'box-drawer' },
    { id: 'tuck',    name: 'Tuck End Box', desc: 'Versatile box with tuck-in flaps for secure closure', img: 'box-tuck' },
    { id: 'display', name: 'Display Box',  desc: 'Perfect for retail display and point of sale',      img: 'box-display' },
    { id: 'pillow',  name: 'Pillow Box',   desc: 'Unique pillow-shaped box for special packaging',    img: 'box-pillow' },
  ];

  return (
    <div style={{ flex: 1, minWidth: 0, display: 'flex', flexDirection: 'column', height: '100%' }}>
      {/* topbar */}
      <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 24, padding: '28px 32px 20px' }}>
        <div>
          <h1 style={{ fontSize: 24, fontWeight: 600, letterSpacing: '-0.01em' }}>Box Types</h1>
          <p style={{ fontSize: 14, color: 'var(--text-secondary)', marginTop: 6 }}>Select a box type to start designing</p>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 14, flex: 'none' }}>
          <div style={{ width: 300 }}><SearchInput placeholder="Search box types…" /></div>
          <div style={{ position: 'relative' }}>
            <IconButton size={44} label="Notifications"><I.Bell /></IconButton>
            <span style={{ position: 'absolute', top: -4, right: -4 }}><Badge tone="blue" size="sm">3</Badge></span>
          </div>
        </div>
      </div>

      {/* filter tabs */}
      <div style={{ padding: '4px 32px 20px' }}>
        <Tabs variant="pill" tabs={['All Types', 'Retail Boxes', 'Mailer Boxes', 'Rigid Boxes', 'Drawer Boxes', 'Display Boxes']} />
      </div>

      {/* grid */}
      <div style={{ flex: 1, overflowY: 'auto', padding: '0 32px 32px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 24 }}>
          {boxes.map((b) => (
            <BoxCard key={b.id} name={b.name} description={b.desc} badge={b.badge}
              image={`/assets/mockups/${b.img}.png`}
              selected={b.id === 'mailer'} disabled={!b.clickable}
              onClick={() => b.clickable && onPick && onPick()} />
          ))}
        </div>
      </div>
    </div>
  );
}
window.BoxSelection = BoxSelection;
