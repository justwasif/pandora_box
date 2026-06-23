// Screen 5 / 6 — dieline editor: blank dieline → AI-designed PUREVÉ, with the
// elements library and the agent design flow.
function Ruler({ horizontal }) {
  const marks = Array.from({ length: 12 });
  return (
    <div style={{
      position: 'absolute', background: 'var(--bg-secondary)', color: 'var(--text-muted)',
      fontFamily: 'var(--font-mono)', fontSize: 10,
      ...(horizontal
        ? { top: 0, left: 28, right: 0, height: 28, display: 'flex', borderBottom: '1px solid var(--border-default)' }
        : { top: 28, left: 0, bottom: 0, width: 28, borderRight: '1px solid var(--border-default)' }),
    }}>
      {marks.map((_, i) => horizontal
        ? <span key={i} style={{ width: 60, flex: 'none', paddingLeft: 4, paddingTop: 6, borderLeft: '1px solid var(--border-subtle)' }}>{i * 50}</span>
        : <span key={i} style={{ display: 'block', height: 56, paddingLeft: 4, paddingTop: 2, borderTop: '1px solid var(--border-subtle)' }}>{i * 50}</span>)}
    </div>
  );
}

function LegendBar({ size }) {
  const items = [['Cut', 'solid', 'var(--line-cut)'], ['Fold', 'dashed', 'var(--line-fold)'], ['Bleed', 'dashed', 'var(--line-bleed)'], ['Margin', 'dashed', 'var(--line-margin)'], ['Safe Zone', 'dashed', 'var(--line-safe)']];
  return (
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '12px 24px', borderTop: '1px solid var(--border-default)', background: 'var(--bg-secondary)' }}>
      <div style={{ display: 'flex', gap: 24, padding: '8px 18px', border: '1px solid var(--border-default)', borderRadius: 'var(--radius-pill)' }}>
        {items.map(([l, s, c]) => (
          <span key={l} style={{ display: 'flex', alignItems: 'center', gap: 9, fontSize: 13 }}>
            <span style={{ width: 24, borderTop: `2px ${s} ${c}` }} />{l}
          </span>
        ))}
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
        <span style={{ fontFamily: 'var(--font-mono)', fontSize: 13, color: 'var(--text-secondary)' }}>{size}</span>
        <button style={{ height: 34, padding: '0 14px', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border-default)', background: 'var(--bg-card)', color: 'var(--text-primary)', fontSize: 13, fontFamily: 'var(--font-ui)', cursor: 'pointer' }}>Fit to View</button>
      </div>
    </div>
  );
}

function ElementsLibrary() {
  const { SearchInput, Tabs, Select } = window.PackQDesignSystem_f54bd0;
  const I = window.PQIcons;
  const tiles = [I.Cube, I.Sparkles, I.Fold, I.Type, I.Pattern, I.Box, I.Image, I.Template, I.Link, I.Settings, I.Measure, I.Scissors];
  return (
    <div style={{ width: 340, flex: 'none', borderLeft: '1px solid var(--border-default)', background: 'var(--bg-secondary)', display: 'flex', flexDirection: 'column' }}>
      <div style={{ padding: '16px 18px 0' }}>
        <Tabs variant="underline" tabs={['Elements', 'Textures', 'Patterns', 'Uploads']} style={{ marginBottom: 16 }} />
        <div style={{ marginBottom: 12 }}><SearchInput placeholder="Search 10,000+ elements" size="sm" /></div>
        <div style={{ marginBottom: 14 }}><Select options={['All Categories', 'Logos', 'Shapes', 'Icons']} /></div>
        <div style={{ display: 'flex', gap: 8, marginBottom: 16 }}>
          {['Popular', 'Logo', 'Shapes', 'Icons'].map((t, i) => (
            <span key={t} style={{ fontSize: 13, fontWeight: 500, padding: '6px 14px', borderRadius: 'var(--radius-pill)', cursor: 'pointer', background: i === 0 ? 'var(--accent-blue-faint)' : 'transparent', color: i === 0 ? 'var(--accent-blue-light)' : 'var(--text-secondary)' }}>{t}</span>
          ))}
        </div>
      </div>
      <div style={{ flex: 1, overflowY: 'auto', padding: '0 18px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 12 }}>
          {tiles.map((Ico, i) => (
            <div key={i} style={{ aspectRatio: '1', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'var(--bg-card)', border: '1px solid ' + (i === 0 ? 'var(--accent-blue)' : 'var(--border-default)'), borderRadius: 'var(--radius-md)', color: 'var(--text-primary)', cursor: 'pointer' }}>
              <Ico size={28} stroke={1.4} />
            </div>
          ))}
        </div>
      </div>
      <div style={{ padding: '14px 18px', borderTop: '1px solid var(--border-subtle)', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 13, color: 'var(--text-secondary)' }}>
          <I.ChevLeft size={16} />
          {['1', '2', '3', '…', '417'].map((p, i) => <span key={i} style={{ padding: '2px 7px', borderRadius: 6, background: i === 0 ? 'var(--accent-blue)' : 'transparent', color: i === 0 ? '#fff' : 'var(--text-secondary)', cursor: 'pointer' }}>{p}</span>)}
          <I.ChevRight size={16} />
        </div>
        <span style={{ fontSize: 12, color: 'var(--text-muted)' }}>10,000+ Elements</span>
      </div>
    </div>
  );
}

function DielineEditor({ onPreview }) {
  const { IconButton, Button, Tabs, SegmentedControl, NumberStepper, Select, Checkbox, ChatBubble } = window.PackQDesignSystem_f54bd0;
  const I = window.PQIcons;
  const [designed, setDesigned] = React.useState(false);
  const [agentOpen, setAgentOpen] = React.useState(false);
  const [phase, setPhase] = React.useState('idle'); // idle|thinking|cube|done
  const [prompt, setPrompt] = React.useState('luxury minimalist soap brand matte black gold');
  const timers = React.useRef([]);
  React.useEffect(() => () => timers.current.forEach(clearTimeout), []);

  const runDesign = () => {
    if (phase !== 'idle') return;
    setPhase('thinking');
    timers.current.push(setTimeout(() => setPhase('cube'), 1400));
    timers.current.push(setTimeout(() => { setDesigned(true); setPhase('done'); }, 3400));
  };

  const railTools = [['Select', I.Cursor, true], ['Shape', I.Box], ['Text', I.Type], ['Pattern', I.Pattern], ['Line', I.Measure], ['Cut', I.Scissors], ['Fold', I.Fold]];

  return (
    <div style={{ flex: 1, minWidth: 0, display: 'flex', flexDirection: 'column', height: '100%' }}>
      {/* topbar */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: 'var(--topbar-height)', padding: '0 24px', borderBottom: '1px solid var(--border-default)', flex: 'none' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
          <img src="/assets/logo/packq-mark.svg" width="30" height="30" alt="" />
          <div style={{ display: 'flex', alignItems: 'center', gap: 9, fontSize: 14 }}>
            {['Projects', designed ? 'Soap Box' : 'Luxury Box', 'Dieline Design'].map((c, i, a) => (
              <React.Fragment key={i}>
                <span style={{ color: i === a.length - 1 ? 'var(--text-primary)' : 'var(--text-secondary)', fontWeight: i === a.length - 1 ? 600 : 400 }}>{c}</span>
                {i < a.length - 1 && <I.ChevRight size={14} style={{ color: 'var(--text-muted)' }} />}
              </React.Fragment>
            ))}
          </div>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <IconButton label="Undo"><I.Undo size={17} /></IconButton>
          <IconButton label="Redo"><I.Redo size={17} /></IconButton>
          <Button variant="secondary" iconLeft={<I.Cloud size={16} />}>Save</Button>
          <Button variant="secondary" iconLeft={<I.Share size={16} />}>Share</Button>
          <Button variant="primary" iconLeft={<I.Download size={16} />} iconRight={<I.ChevDown size={15} />}>Export</Button>
          <div style={{ marginLeft: 6, paddingLeft: 6 }}>
            <Tabs variant="pill" defaultValue="Artboard"
              tabs={[{ label: 'Artboard', value: 'Artboard' }, { label: '3D Preview', value: 'p' }, { label: 'Mockup', value: 'm' }]}
              onChange={(v) => v === 'p' && onPreview && onPreview()} />
          </div>
        </div>
      </div>

      <div style={{ flex: 1, display: 'flex', minHeight: 0 }}>
        {/* tool rail */}
        <div style={{ width: 'var(--toolrail-width)', flex: 'none', borderRight: '1px solid var(--border-default)', background: 'var(--bg-secondary)', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4, padding: '12px 0' }}>
          {railTools.map(([l, Ico, on]) => <window.PackQDesignSystem_f54bd0.ToolButton key={l} label={l} active={on}><Ico size={17} /></window.PackQDesignSystem_f54bd0.ToolButton>)}
        </div>

        {/* settings panel */}
        <div style={{ width: 240, flex: 'none', borderRight: '1px solid var(--border-default)', background: 'var(--bg-secondary)', padding: 20, overflowY: 'auto' }}>
          <h2 style={{ fontSize: 18, fontWeight: 600, marginBottom: 18 }}>Dieline</h2>
          <div className="ds-label" style={{ marginBottom: 10 }}>Size Mode</div>
          <SegmentedControl options={['Custom', 'Presets']} style={{ width: '100%', marginBottom: 18 }} />
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 16 }}>
            <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 10 }}>
              <DimRow label="W" value={designed ? 220 : 350} />
              <DimRow label="H" value={designed ? 110 : 250} />
              <DimRow label="D" value={designed ? 60 : 120} />
            </div>
            <I.Link size={16} style={{ color: 'var(--text-secondary)' }} />
          </div>
          <div className="ds-label" style={{ marginBottom: 8 }}>Units</div>
          <Select options={['mm', 'cm', 'in']} style={{ marginBottom: 20 }} />
          <div className="ds-label" style={{ marginBottom: 12 }}>Bleed &amp; Margin</div>
          <BleedRow label="Bleed" value="3" color="var(--line-bleed)" />
          <BleedRow label="Margin" value="6" color="var(--line-margin)" />
          <BleedRow label="Safe Zone" value="12" color="var(--line-safe)" />
          <div className="ds-label" style={{ margin: '20px 0 12px' }}>Views</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12, marginBottom: 18 }}>
            <Checkbox label="Show Bleed" defaultChecked />
            <Checkbox label="Show Margin" defaultChecked />
            <Checkbox label="Show Safe Zone" defaultChecked />
          </div>
          <div className="ds-label" style={{ marginBottom: 12 }}>Options</div>
          <Checkbox label="Show Dimensions" />
          <Button variant="primary" fullWidth style={{ marginTop: 20 }}>Update Dieline</Button>
        </div>

        {/* canvas */}
        <div style={{ flex: 1, minWidth: 0, display: 'flex', flexDirection: 'column', minHeight: 0 }}>
          <div style={{ flex: 1, position: 'relative', background: '#0b0f1b', overflow: 'hidden' }}>
            <Ruler horizontal /><Ruler />
            <div style={{ position: 'absolute', inset: '28px 0 0 28px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <img src={`/assets/mockups/dieline-${designed ? 'pureve' : 'blank'}.png`} alt="" style={{ maxHeight: '94%', maxWidth: '88%', objectFit: 'contain' }} />
            </div>
            {/* zoom toolbar */}
            <div style={{ position: 'absolute', top: 40, right: 24, display: 'flex', gap: 6 }}>
              <span style={{ display: 'flex', gap: 2, padding: 4, background: 'var(--bg-card)', border: '1px solid var(--border-default)', borderRadius: 'var(--radius-sm)' }}>
                <IconButton variant="active" size={30}><I.Cursor size={15} /></IconButton>
                <IconButton variant="ghost" size={30}><I.Hand size={15} /></IconButton>
              </span>
              <span style={{ display: 'flex', alignItems: 'center', gap: 4, padding: '0 6px', background: 'var(--bg-card)', border: '1px solid var(--border-default)', borderRadius: 'var(--radius-sm)' }}>
                <IconButton variant="ghost" size={28}><I.Minus size={14} /></IconButton>
                <span style={{ fontSize: 13, fontFamily: 'var(--font-mono)' }}>100%</span>
                <IconButton variant="ghost" size={28}><I.Plus size={14} /></IconButton>
              </span>
              <IconButton size={36}><I.Fit size={15} /></IconButton>
            </div>
            {/* Design with AI */}
            {!agentOpen && !designed && (
              <button onClick={() => setAgentOpen(true)} style={{ position: 'absolute', bottom: 28, left: '50%', transform: 'translateX(-50%)', display: 'inline-flex', alignItems: 'center', gap: 9, height: 48, padding: '0 24px', borderRadius: 'var(--radius-pill)', border: 'none', background: 'var(--accent-blue)', color: '#fff', fontFamily: 'var(--font-ui)', fontSize: 15, fontWeight: 500, cursor: 'pointer', boxShadow: 'var(--glow-blue-md)' }}>
                <I.Sparkles size={18} /> Design with AI
              </button>
            )}
          </div>
          <LegendBar size={designed ? '220 × 110 × 60 mm' : '350 × 250 × 120 mm'} />
        </div>

        {/* right: elements library OR agent */}
        {agentOpen ? (
          <window.AgentPanel showHelp onClose={() => { setAgentOpen(false); }}
            value={phase === 'idle' ? prompt : ''} onChange={setPrompt} onSubmit={runDesign} highlight={phase === 'idle'}>
            {phase !== 'idle' && <ChatBubble role="user" time="10:24 AM">{prompt}</ChatBubble>}
            {phase === 'thinking' && <ChatBubble role="ai" time="10:24 AM">Designing your luxury soap packaging<window.ThinkingDots /></ChatBubble>}
            {phase === 'cube' && (
              <div>
                <ChatBubble role="ai" time="10:24 AM">Designing your luxury soap packaging…</ChatBubble>
                <window.GlowCube />
              </div>
            )}
            {phase === 'done' && (
              <>
                <ChatBubble role="ai" time="10:24 AM">Designing your luxury soap packaging…</ChatBubble>
                <ChatBubble role="ai" time="10:25 AM">
                  <div style={{ marginBottom: 12 }}>Here is your dieline design.</div>
                  <img src="/assets/mockups/dieline-pureve.png" alt="" style={{ width: '100%', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-default)' }} />
                  <div style={{ marginTop: 12, color: 'var(--text-secondary)' }}>Matte black base with gold foil accents. Minimalist, elegant, and luxurious.</div>
                  <div style={{ display: 'flex', gap: 14, marginTop: 12, color: 'var(--text-secondary)' }}>
                    <I.Copy size={16} style={{ cursor: 'pointer' }} /><I.ThumbUp size={16} style={{ cursor: 'pointer' }} /><I.ThumbDown size={16} style={{ cursor: 'pointer' }} />
                  </div>
                </ChatBubble>
              </>
            )}
          </window.AgentPanel>
        ) : <ElementsLibrary />}
      </div>
    </div>
  );
}

function DimRow({ label, value }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
      <span style={{ fontSize: 13, color: 'var(--text-secondary)', width: 12 }}>{label}</span>
      <div style={{ flex: 1, display: 'flex', alignItems: 'center', height: 36, background: 'var(--bg-primary)', border: '1px solid var(--border-default)', borderRadius: 'var(--radius-sm)', padding: '0 10px' }}>
        <input defaultValue={value} style={{ flex: 1, minWidth: 0, background: 'transparent', border: 'none', outline: 'none', color: 'var(--text-primary)', fontFamily: 'var(--font-ui)', fontSize: 14 }} />
        <span style={{ fontSize: 12, color: 'var(--text-muted)' }}>mm</span>
      </div>
    </div>
  );
}

function BleedRow({ label, value, color }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 10 }}>
      <span style={{ fontSize: 13, color: 'var(--text-secondary)' }}>{label}</span>
      <div style={{ display: 'flex', alignItems: 'center', gap: 8, width: 110, height: 34, background: 'var(--bg-primary)', border: '1px solid var(--border-default)', borderRadius: 'var(--radius-sm)', padding: '0 10px' }}>
        <input defaultValue={value} style={{ flex: 1, minWidth: 0, background: 'transparent', border: 'none', outline: 'none', color: 'var(--text-primary)', fontFamily: 'var(--font-ui)', fontSize: 13 }} />
        <span style={{ fontSize: 12, color: 'var(--text-muted)' }}>mm</span>
        <span style={{ width: 14, height: 14, flex: 'none', border: `1.5px dashed ${color}`, borderRadius: 3 }} />
      </div>
    </div>
  );
}

window.DielineEditor = DielineEditor;
