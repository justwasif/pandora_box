// PackQ — app entry point.
// Order matters: globals first (sets window.React) → tokens → design-system
// namespace → icons → screens (each self-registers on window) → render.
import './globals.js';
import './styles.css';
import './ds/index.js';

// Screens & shared pieces register themselves on `window` (icons.jsx →
// window.PQIcons/Icon; AgentPanel → window.AgentPanel/ParticleOrb/…; each
// screen → window.<Name>). Imported for their side effects.
import './screens/icons.jsx';
import './screens/AgentPanel.jsx';
import './screens/Sidebar.jsx';
import './screens/BoxSelection.jsx';
import './screens/Editor3D.jsx';
import './screens/DielineEditor.jsx';
import './screens/Preview3D.jsx';

import React from 'react';
import { createRoot } from 'react-dom/client';

// Top-level screen flow: selection → editor → dieline → preview
// (verbatim from the design zip's ui_kits/packq-app/index.html).
// Optional `?screen=editor|dieline|preview` deep-links straight to a state
// (handy for demos/sharing); defaults to the normal flow from 'selection'.
const VALID_SCREENS = ['selection', 'editor', 'dieline', 'preview'];
function initialScreen() {
  const q = new URLSearchParams(window.location.search).get('screen');
  return VALID_SCREENS.includes(q) ? q : 'selection';
}

function App() {
  const [screen, setScreen] = React.useState(initialScreen);
  const go = (s) => setScreen(s);

  let body;
  if (screen === 'selection') body = <><window.Sidebar active="Box Types" /><window.BoxSelection onPick={() => go('editor')} /></>;
  else if (screen === 'editor') body = <window.Editor3D onSave={() => go('dieline')} />;
  else if (screen === 'dieline') body = <window.DielineEditor onPreview={() => go('preview')} />;
  else body = <window.Preview3D onBack={() => go('dieline')} />;

  return <div className="screen" key={screen}>{body}</div>;
}

createRoot(document.getElementById('app')).render(<App />);
