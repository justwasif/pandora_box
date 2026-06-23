// Screen 2 / 3 — 3D editor with dimensions, materials, and the AI morph flow.
function RoughnessDial({ value = 25 }) {
  const r = 22, c = 2 * Math.PI * r, off = c * (1 - value / 100);
  return (
    <div style={{ position: 'relative', width: 64, height: 64 }}>
      <svg width="64" height="64" viewBox="0 0 64 64" style={{ transform: 'rotate(-90deg)' }}>
        <circle cx="32" cy="32" r={r} fill="none" stroke="var(--border-default)" strokeWidth="5" />
        <circle cx="32" cy="32" r={r} fill="none" stroke="var(--accent-blue)" strokeWidth="5"
          strokeLinecap="round" strokeDasharray={c} strokeDashoffset={off} />
      </svg>
      <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 15, fontWeight: 600 }}>{value}</div>
    </div>
  );
}

function Collapsible({ label }) {
  const I = window.PQIcons;
  return (
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '14px 0', borderTop: '1px solid var(--border-subtle)', cursor: 'pointer' }}>
      <span style={{ fontSize: 13, fontWeight: 500 }}>{label}</span>
      <I.ChevDown size={16} style={{ color: 'var(--text-secondary)' }} />
    </div>
  );
}

function EditorTopbar({ morphed, onSave, onToggleAgent, agentOpen }) {
  const { IconButton, Button, Badge } = window.PackQDesignSystem_f54bd0;
  const I = window.PQIcons;
  const crumbs = morphed
    ? ['Dashboard', 'Projects', 'Luxury Box', 'Magnetic Box']
    : ['Dashboard', 'Projects', 'Subscription Box', 'Mailer Box'];
  return (
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: 'var(--topbar-height)', padding: '0 24px', borderBottom: '1px solid var(--border-default)', flex: 'none' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
        <img src="/assets/logo/packq-mark.svg" width="30" height="30" alt="" />
        <div style={{ display: 'flex', alignItems: 'center', gap: 9, fontSize: 14 }}>
          {crumbs.map((c, i) => (
            <React.Fragment key={i}>
              <span style={{ color: i === crumbs.length - 1 ? 'var(--text-primary)' : 'var(--text-secondary)', fontWeight: i === crumbs.length - 1 ? 600 : 400 }}>{c}</span>
              {i < crumbs.length - 1 && <I.ChevRight size={14} style={{ color: 'var(--text-muted)' }} />}
            </React.Fragment>
          ))}
        </div>
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
        <IconButton label="Undo"><I.Undo size={17} /></IconButton>
        <IconButton label="Redo"><I.Redo size={17} /></IconButton>
        <div style={{ display: 'flex', alignItems: 'center', gap: 7, color: 'var(--status-success)', fontSize: 13, margin: '0 4px' }}>
          <I.Cloud size={17} /> Cloud Saved
        </div>
        {morphed && <Button variant="primary" size="md" iconLeft={<I.Cloud size={16} />} onClick={onSave}>Save</Button>}
        <Button variant="secondary" iconLeft={<I.Share size={16} />}>Share</Button>
        <Button variant="primary" iconLeft={<I.Download size={16} />} iconRight={<I.ChevDown size={15} />}>Export</Button>
        {!agentOpen && <Button variant="secondary" iconLeft={<I.Sparkles size={16} />} onClick={onToggleAgent}>PackQ AI</Button>}
      </div>
    </div>
  );
}

function Editor3D({ onSave }) {
  const { NumberStepper, Select, Tabs, ColorSwatch, ToolButton, Button, IconButton, SegmentedControl, ChatBubble } = window.PackQDesignSystem_f54bd0;
  const I = window.PQIcons;
  const [agentOpen, setAgentOpen] = React.useState(true);
  const [phase, setPhase] = React.useState('idle');     // idle|thinking|working|done
  const [morphed, setMorphed] = React.useState(false);
  const [prompt, setPrompt] = React.useState('make the box taller with a magnetic lid closure');
  const [dims, setDims] = React.useState({ L: 250, W: 180, H: 80, T: 2 });
  const timers = React.useRef([]);

  React.useEffect(() => () => timers.current.forEach(clearTimeout), []);

  const runMorph = () => {
    if (phase !== 'idle') return;
    setPhase('thinking');
    timers.current.push(setTimeout(() => setPhase('working'), 1300));
    timers.current.push(setTimeout(() => {
      setDims({ L: 220, W: 160, H: 120, T: 2 });
      setMorphed(true);
      setPhase('done');
    }, 3000));
  };

  const swatches = ['#ffffff', 'var(--mat-kraft)', 'var(--mat-charcoal)', '#0a0d14', 'var(--mat-grey)', 'var(--mat-tan)', 'var(--mat-copper)'];
  const tools = [['Select', I.Cursor, true], ['Pan', I.Hand], ['Rotate', I.Rotate], ['Zoom', I.Zoom], ['Fit View', I.Fit], ['Measure', I.Measure]];

  return (
    <div style={{ flex: 1, minWidth: 0, display: 'flex', flexDirection: 'column', height: '100%' }}>
      <EditorTopbar morphed={morphed} onSave={onSave} agentOpen={agentOpen} onToggleAgent={() => setAgentOpen(true)} />

      <div style={{ flex: 1, display: 'flex', minHeight: 0 }}>
        {/* LEFT: dimensions panel */}
        <div style={{ width: 'var(--panel-left-width)', flex: 'none', borderRight: '1px solid var(--border-default)', padding: 22, overflowY: 'auto', background: 'var(--bg-secondary)' }}>
          <h2 style={{ fontSize: 18, fontWeight: 600, marginBottom: 18 }}>Dimensions</h2>
          <Field label="Unit"><Select options={['mm', 'cm', 'in']} /></Field>
          <Field label="Length (L)"><NumberStepper value={dims.L} step={5} onChange={(v) => setDims({ ...dims, L: v })} /></Field>
          <Field label="Width (W)"><NumberStepper value={dims.W} step={5} onChange={(v) => setDims({ ...dims, W: v })} /></Field>
          <Field label="Height (H)"><NumberStepper value={dims.H} step={5} onChange={(v) => setDims({ ...dims, H: v })} /></Field>
          <Field label={morphed ? 'Wall Thickness' : 'Thickness'}><NumberStepper value={dims.T} suffix="mm" min={1} max={10} onChange={(v) => setDims({ ...dims, T: v })} /></Field>

          {morphed ? (
            <>
              <Field label="Box Style"><Select options={['Magnetic Lid', 'Tuck Flap', 'Slide Drawer']} /></Field>
              <Collapsible label="Materials" /><Collapsible label="Finishes" /><Collapsible label="Graphics" />
            </>
          ) : (
            <div style={{ marginTop: 8, marginBottom: 18, padding: 16, border: '1px solid var(--border-default)', borderRadius: 'var(--radius-md)', background: 'var(--bg-card)' }}>
              <div className="ds-label" style={{ marginBottom: 12 }}>Dieline preview</div>
              <img src="/assets/mockups/dieline-blank.png" alt="" style={{ width: '100%', borderRadius: 6, opacity: 0.55, filter: 'grayscale(0.4)' }} />
            </div>
          )}
          <Button variant="primary" fullWidth iconLeft={<I.Cloud size={16} />} style={{ marginTop: 8 }}>Apply Changes</Button>
        </div>

        {/* CENTER: 3D canvas */}
        <div style={{ flex: 1, minWidth: 0, position: 'relative', background: 'var(--bg-canvas-3d)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          {morphed && (
            <div style={{ position: 'absolute', top: 22, left: 26, display: 'flex', alignItems: 'center', gap: 12 }}>
              <span style={{ fontSize: 18, fontWeight: 600 }}>Magnetic Box</span>
              <span style={{ fontSize: 12, color: 'var(--text-secondary)', border: '1px solid var(--border-default)', borderRadius: 'var(--radius-pill)', padding: '3px 10px' }}>3D View</span>
            </div>
          )}
          <img src={`/assets/mockups/editor-box-${morphed ? 'wireframe' : 'white'}.png`} alt=""
            style={{ maxHeight: '82%', maxWidth: '78%', objectFit: 'contain', transition: 'opacity .4s ease' }} />

          {/* bottom controls */}
          {agentOpen ? (
            <div style={{ position: 'absolute', bottom: 22, left: '50%', transform: 'translateX(-50%)' }}>
              <SegmentedControl
                options={[{ label: 'Wireframe', value: 'w', icon: <I.Box size={15} /> }, { label: 'Shaded', value: 's', icon: <I.Cube size={15} /> }, { label: 'Realistic', value: 'r', icon: <I.Image size={15} /> }]}
                defaultValue={morphed ? 'w' : 's'} />
            </div>
          ) : (
            <div style={{ position: 'absolute', bottom: 22, left: '50%', transform: 'translateX(-50%)', display: 'flex', gap: 4, padding: 8, background: 'var(--bg-secondary)', border: '1px solid var(--border-default)', borderRadius: 'var(--radius-pill)' }}>
              {tools.map(([l, Ico, on]) => <ToolButton key={l} label={l} active={on}><Ico size={18} /></ToolButton>)}
            </div>
          )}
          {/* theme toggle */}
          <div style={{ position: 'absolute', bottom: 24, left: 24, display: 'flex', alignItems: 'center', gap: 8, color: 'var(--text-secondary)' }}>
            <I.Moon size={16} /><span style={{ width: 38, height: 20, borderRadius: 999, background: 'var(--accent-blue)', position: 'relative' }}><span style={{ position: 'absolute', top: 2, right: 2, width: 16, height: 16, borderRadius: '50%', background: '#fff' }} /></span>
          </div>
        </div>

        {/* RIGHT: material panel OR tool rail */}
        {agentOpen ? (
          <div style={{ width: 56, flex: 'none', borderLeft: '1px solid var(--border-default)', background: 'var(--bg-secondary)', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6, padding: '14px 0' }}>
            {tools.map(([l, Ico, on]) => <ToolButton key={l} label={l} active={on}><Ico size={17} /></ToolButton>)}
          </div>
        ) : (
          <div style={{ width: 'var(--panel-right-width)', flex: 'none', borderLeft: '1px solid var(--border-default)', background: 'var(--bg-secondary)', padding: 22, overflowY: 'auto' }}>
            <Tabs variant="underline" tabs={['Material', 'Inside', 'Finish']} style={{ marginBottom: 22 }} />
            <div className="ds-label" style={{ marginBottom: 10 }}>Material</div>
            <Select options={['White Corrugated', 'Kraft', 'Rigid Board']} style={{ marginBottom: 16 }} />
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 14, marginBottom: 26 }}>
              {swatches.map((c, i) => <ColorSwatch key={i} color={c} selected={i === 0} size={42} />)}
            </div>
            <div className="ds-label" style={{ marginBottom: 10 }}>Texture</div>
            <Select options={['Light', 'Medium', 'Heavy']} style={{ marginBottom: 16 }} />
            <div style={{ display: 'flex', gap: 18, alignItems: 'center', marginBottom: 26 }}>
              <div style={{ width: 88, height: 64, borderRadius: 8, background: 'repeating-linear-gradient(135deg,#c8ccd2,#c8ccd2 2px,#b9bec6 2px,#b9bec6 4px)' }} />
              <div style={{ textAlign: 'center' }}><RoughnessDial value={25} /><div style={{ fontSize: 11, color: 'var(--text-secondary)', marginTop: 4 }}>Roughness</div></div>
            </div>
            <Collapsible label="Print Options" /><Collapsible label="Edge Color" /><Collapsible label="Environment" />
            <div style={{ display: 'flex', gap: 12, marginTop: 22 }}>
              <Button variant="secondary" fullWidth>Preview</Button>
              <Button variant="primary" fullWidth>Render</Button>
            </div>
          </div>
        )}

        {/* AGENT PANEL */}
        {agentOpen && (
          <window.AgentPanel onClose={() => setAgentOpen(false)}
            value={phase === 'idle' ? prompt : ''} onChange={setPrompt} onSubmit={runMorph}
            highlight={phase === 'idle'}
            placeholder={phase === 'idle' ? '' : 'Ask anything about packaging design…'}>
            <ChatBubble role="ai" time="10:23 AM">Hi! Describe the box you want and I'll reshape it — try changing the size, closure, or proportions.</ChatBubble>
            {phase !== 'idle' && <ChatBubble role="user" time="10:24 AM">{prompt}</ChatBubble>}
            {phase === 'thinking' && <ChatBubble role="ai" time="10:24 AM"><span>Thinking</span><window.ThinkingDots /></ChatBubble>}
            {phase === 'working' && (
              <div>
                <window.ParticleOrb />
                <p style={{ textAlign: 'center', color: 'var(--text-secondary)', fontSize: 14, marginTop: 6 }}>Adjusting box height and configuring magnetic lid closure…</p>
              </div>
            )}
            {phase === 'done' && <ChatBubble role="ai" time="10:25 AM">Done — your box is now 120&nbsp;mm tall with a magnetic lid closure. Hit <strong style={{ color: 'var(--text-primary)' }}>Save</strong> to generate the dieline.</ChatBubble>}
          </window.AgentPanel>
        )}
      </div>
    </div>
  );
}

function Field({ label, children }) {
  return (
    <div style={{ marginBottom: 16 }}>
      <label style={{ display: 'block', fontSize: 13, fontWeight: 500, color: 'var(--text-secondary)', marginBottom: 7 }}>{label}</label>
      {children}
    </div>
  );
}

window.Editor3D = Editor3D;
