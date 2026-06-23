// Screen 7 — final 3D preview: studio grid of rendered PUREVÉ boxes.
function Preview3D({ onBack }) {
  const I = window.PQIcons;
  const shots = ['soap-front', 'soap-angle', 'soap-side', 'soap-back', 'soap-natural', 'soap-top'];
  return (
    <div style={{ flex: 1, minWidth: 0, position: 'relative', height: '100%', background: '#000', overflow: 'hidden' }}>
      <button onClick={onBack} style={{
        position: 'absolute', top: 22, left: 22, zIndex: 5, display: 'inline-flex', alignItems: 'center', gap: 8,
        height: 40, padding: '0 16px', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border-default)',
        background: 'rgba(15,20,34,0.7)', backdropFilter: 'blur(8px)', color: 'var(--text-primary)',
        fontFamily: 'var(--font-ui)', fontSize: 14, fontWeight: 500, cursor: 'pointer',
      }}><I.ChevLeft size={17} /> Back to editor</button>

      <div style={{ position: 'absolute', top: 22, right: 26, zIndex: 5, display: 'flex', alignItems: 'center', gap: 12 }}>
        <span style={{ fontSize: 13, color: 'var(--text-secondary)' }}>PUREVÉ · Luxury Soap</span>
        <window.PackQDesignSystem_f54bd0.Button variant="primary" size="sm" iconLeft={<I.Download size={15} />}>Export Renders</window.PackQDesignSystem_f54bd0.Button>
      </div>

      <div style={{
        position: 'absolute', inset: 0, display: 'grid',
        gridTemplateColumns: 'repeat(3, 1fr)', gridTemplateRows: 'repeat(2, 1fr)',
        gap: 0, padding: '64px 8px 8px',
      }}>
        {shots.map((s) => (
          <div key={s} style={{ position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden' }}>
            <img src={`/assets/mockups/${s}.png`} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
          </div>
        ))}
      </div>

      {/* subtle vignette to fuse the grid into one studio scene */}
      <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none', boxShadow: 'inset 0 0 160px 40px rgba(0,0,0,0.9)' }} />
    </div>
  );
}
window.Preview3D = Preview3D;
