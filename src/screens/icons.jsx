// PackQ icon set — Lucide-style line icons (stroke 1.8, MIT). Shared across the kit.
// Exposes window.PQIcons (a name->component map) and window.Icon (generic wrapper).
const Icon = ({ size = 20, stroke = 1.8, children, style = {} }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none"
    stroke="currentColor" strokeWidth={stroke} strokeLinecap="round" strokeLinejoin="round"
    style={{ display: 'block', ...style }}>{children}</svg>
);

const P = (...d) => d.map((x, i) => React.cloneElement(x, { key: i }));

const PQIcons = {
  Home:     (p) => <Icon {...p}>{P(<path d="M3 11l9-8 9 8"/>, <path d="M5 10v10h14V10"/>, <path d="M9 20v-6h6v6"/>)}</Icon>,
  Folder:   (p) => <Icon {...p}><path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/></Icon>,
  Template: (p) => <Icon {...p}>{P(<rect x="3" y="3" width="18" height="18" rx="2"/>, <path d="M3 9h18"/>, <path d="M9 21V9"/>)}</Icon>,
  Box:      (p) => <Icon {...p}>{P(<path d="M3 8l9-5 9 5v8l-9 5-9-5z"/>, <path d="M3 8l9 5 9-5"/>, <path d="M12 13v8"/>)}</Icon>,
  Image:    (p) => <Icon {...p}>{P(<rect x="3" y="3" width="18" height="18" rx="2"/>, <circle cx="8.5" cy="8.5" r="1.5"/>, <path d="m21 15-5-5L5 21"/>)}</Icon>,
  Cube:     (p) => <Icon {...p}>{P(<path d="M12 2 3 7v10l9 5 9-5V7z"/>, <path d="M3 7l9 5 9-5"/>, <path d="M12 12v10"/>)}</Icon>,
  Orders:   (p) => <Icon {...p}>{P(<rect x="4" y="3" width="16" height="18" rx="2"/>, <path d="M8 7h8M8 11h8M8 15h5"/>)}</Icon>,
  Team:     (p) => <Icon {...p}>{P(<circle cx="9" cy="8" r="3"/>, <path d="M3 20a6 6 0 0 1 12 0"/>, <path d="M16 5.5a3 3 0 0 1 0 5"/>, <path d="M18 20a6 6 0 0 0-3-5"/>)}</Icon>,
  Settings: (p) => <Icon {...p}>{P(<circle cx="12" cy="12" r="3"/>, <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-2.82 1.17V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 7.6 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.6 9H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 4.6a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83"/>)}</Icon>,
  Search:   (p) => <Icon {...p}>{P(<circle cx="11" cy="11" r="7"/>, <path d="m21 21-4.3-4.3"/>)}</Icon>,
  Bell:     (p) => <Icon {...p}>{P(<path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/>, <path d="M10 21a2 2 0 0 0 4 0"/>)}</Icon>,
  Undo:     (p) => <Icon {...p}>{P(<path d="M9 14 4 9l5-5"/>, <path d="M4 9h11a5 5 0 0 1 0 10h-3"/>)}</Icon>,
  Redo:     (p) => <Icon {...p}>{P(<path d="m15 14 5-5-5-5"/>, <path d="M20 9H9a5 5 0 0 0 0 10h3"/>)}</Icon>,
  Cloud:    (p) => <Icon {...p}>{P(<path d="M17.5 19a4.5 4.5 0 0 0 .5-9 6 6 0 0 0-11.5-1.5A4 4 0 0 0 6 18.5"/>, <path d="m9 13 2 2 4-4"/>)}</Icon>,
  Share:    (p) => <Icon {...p}>{P(<circle cx="18" cy="5" r="3"/>, <circle cx="6" cy="12" r="3"/>, <circle cx="18" cy="19" r="3"/>, <path d="m8.6 13.5 6.8 4M15.4 6.5 8.6 10.5"/>)}</Icon>,
  Download: (p) => <Icon {...p}>{P(<path d="M12 3v12"/>, <path d="m7 12 5 5 5-5"/>, <path d="M5 21h14"/>)}</Icon>,
  ChevDown: (p) => <Icon {...p}><path d="m6 9 6 6 6-6"/></Icon>,
  ChevRight:(p) => <Icon {...p}><path d="m9 6 6 6-6 6"/></Icon>,
  ChevLeft: (p) => <Icon {...p}><path d="m15 6-6 6 6 6"/></Icon>,
  Plus:     (p) => <Icon {...p}>{P(<path d="M12 5v14"/>, <path d="M5 12h14"/>)}</Icon>,
  Minus:    (p) => <Icon {...p}><path d="M5 12h14"/></Icon>,
  X:        (p) => <Icon {...p}>{P(<path d="M18 6 6 18"/>, <path d="m6 6 12 12"/>)}</Icon>,
  Refresh:  (p) => <Icon {...p}>{P(<path d="M21 12a9 9 0 1 1-3-6.7"/>, <path d="M21 4v5h-5"/>)}</Icon>,
  Send:     (p) => <Icon {...p}><path d="M5 12h14M13 6l6 6-6 6"/></Icon>,
  Cursor:   (p) => <Icon {...p}><path d="M5 3l6.5 16 2-7 7-2z"/></Icon>,
  Hand:     (p) => <Icon {...p}><path d="M8 13V6a1.5 1.5 0 0 1 3 0v5m0-1V4.5a1.5 1.5 0 0 1 3 0V10m0-1.5a1.5 1.5 0 0 1 3 0V15a6 6 0 0 1-6 6 6 6 0 0 1-5-2.7L4 15"/></Icon>,
  Rotate:   (p) => <Icon {...p}>{P(<path d="M21 12a9 9 0 1 1-3-6.7"/>, <path d="M21 4v5h-5"/>)}</Icon>,
  Zoom:     (p) => <Icon {...p}>{P(<circle cx="11" cy="11" r="7"/>, <path d="m21 21-4.3-4.3M8 11h6M11 8v6"/>)}</Icon>,
  Fit:      (p) => <Icon {...p}><path d="M3 8V5a2 2 0 0 1 2-2h3M16 3h3a2 2 0 0 1 2 2v3M21 16v3a2 2 0 0 1-2 2h-3M8 21H5a2 2 0 0 1-2-2v-3"/></Icon>,
  Measure:  (p) => <Icon {...p}>{P(<path d="m3 17 6-6 4 4 8-8"/>, <path d="M14 7h7v7"/>)}</Icon>,
  Ruler:    (p) => <Icon {...p}>{P(<rect x="3" y="8" width="18" height="8" rx="1"/>, <path d="M7 8v3M11 8v4M15 8v3M19 8v4"/>)}</Icon>,
  Scissors: (p) => <Icon {...p}>{P(<circle cx="6" cy="6" r="2.5"/>, <circle cx="6" cy="18" r="2.5"/>, <path d="M20 4 8.1 15.9M14.5 14.5 20 20M8 8l3 3"/>)}</Icon>,
  Fold:     (p) => <Icon {...p}><path d="M4 20V8l8-4 8 4v12M4 8l8 4 8-4M12 12v8"/></Icon>,
  Type:     (p) => <Icon {...p}><path d="M4 7V5h16v2M9 19h6M12 5v14"/></Icon>,
  ThumbUp:  (p) => <Icon {...p}>{P(<path d="M7 11v9H4a1 1 0 0 1-1-1v-7a1 1 0 0 1 1-1z"/>, <path d="M7 11l4-8a2 2 0 0 1 3 2l-1 5h5a2 2 0 0 1 2 2.3l-1.2 6A2 2 0 0 1 17 20H7"/>)}</Icon>,
  ThumbDown:(p) => <Icon {...p}>{P(<path d="M17 13V4h3a1 1 0 0 1 1 1v7a1 1 0 0 1-1 1z"/>, <path d="M17 13l-4 8a2 2 0 0 1-3-2l1-5H6a2 2 0 0 1-2-2.3l1.2-6A2 2 0 0 1 7 4h10"/>)}</Icon>,
  Copy:     (p) => <Icon {...p}>{P(<rect x="9" y="9" width="11" height="11" rx="2"/>, <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>)}</Icon>,
  Sparkles: (p) => <Icon {...p}>{P(<path d="M12 3v4M12 17v4M3 12h4M17 12h4"/>, <path d="m6 6 2 2M16 16l2 2M18 6l-2 2M8 16l-2 2"/>)}</Icon>,
  Link:     (p) => <Icon {...p}><path d="M9 12a3 3 0 0 1 3-3h3a3 3 0 0 1 0 6M15 12a3 3 0 0 1-3 3H9a3 3 0 0 1 0-6"/></Icon>,
  Help:     (p) => <Icon {...p}>{P(<circle cx="12" cy="12" r="9"/>, <path d="M9.5 9a2.5 2.5 0 0 1 4 1.5c0 1.5-2 2-2 3"/>, <path d="M12 17h.01"/>)}</Icon>,
  Pattern:  (p) => <Icon {...p}>{P(<rect x="3" y="3" width="18" height="18" rx="2"/>, <path d="M3 9h18M3 15h18M9 3v18M15 3v18"/>)}</Icon>,
  Moon:     (p) => <Icon {...p}><path d="M21 12.8A9 9 0 1 1 11.2 3 7 7 0 0 0 21 12.8z"/></Icon>,
  Sun:      (p) => <Icon {...p}>{P(<circle cx="12" cy="12" r="4"/>, <path d="M12 2v2M12 20v2M4 12H2M22 12h-2M5 5l1.5 1.5M17.5 17.5 19 19M19 5l-1.5 1.5M6.5 17.5 5 19"/>)}</Icon>,
};

Object.assign(window, { Icon, PQIcons });
