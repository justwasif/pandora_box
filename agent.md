# PackQ Demo — Agent Build Instructions

> **TO THE AGENT:** You have been given 7 reference images alongside this document. Before writing a single line of code, open all 7 images and study them. Every UI decision — spacing, color, font size, component shape — must be derived from those images first, and this document second. If something looks off compared to the images, fix it. The goal is a demo that looks indistinguishable from a real funded SaaS product.

---

## Project Overview
A scripted interactive demo of a packaging design SaaS tool. 5 screens, one linear flow, no backend. The UI must match the reference images exactly — dark navy theme, blue accents, premium feel.

## Reference Images — Primary Source of Truth

You have been provided 6 reference images. **These images are the highest priority instruction in this document.** Every screen you build must match or exceed the visual quality shown. When this document and the images conflict, the images win.

Study each image carefully before building its corresponding screen:

| Image | Screen | What to extract |
|-------|--------|-----------------|
| Image 1 | Screen 1 — Box Selection | Sidebar layout, card grid, badge style, filter tabs, exact spacing |
| Image 2 | Screen 2 — 3D Editor (initial) | Left panel dimensions UI, bottom toolbar, right material panel, 3D box style |
| Image 3 | Screen 2 — 3D Editor (after agent) | Wireframe glow effect on box, agent panel layout, chat bubble style, particle orb |
| Image 4 | Screen 3 — Blank Dieline | Dieline SVG cross shape, fold/cut/bleed line styles, ruler marks |
| Image 5 | Screen 4 — AI Designed Dieline | Dark filled dieline with gold branding, agent response with thumbnail |
| Image 6 | Screen 5 — 3D Preview | 6-box grid layout, black+gold texture, studio lighting, reflections |

### Per-Image Pixel Instructions

**Image 1 (Box Selection):**
- Sidebar width ~220px, very dark navy, logo top-left with blue cube icon
- Nav items have icon + label, active item has blue left border + subtle blue bg
- Bottom of sidebar: plan info + progress bar + upgrade button + user row
- Main area: white page title "Box Types", grey subtitle below
- Filter tabs row: pill-shaped active tab in blue, others plain text
- Cards: dark bg, rounded corners ~12px, box image fills upper 60%, text at bottom
- Popular badge: small blue pill top-right of card
- Arrow icon: small square button bottom-right of each card
- Non-clickable cards: visibly dimmer than mailer box

**Image 2 (3D Editor initial):**
- Topbar: breadcrumb left, cloud saved (green checkmark + text), share + export buttons right
- Left panel: "Dimensions" heading, unit dropdown, 4 input rows each with label + number field + minus/plus buttons, small dieline thumbnail preview, blue "Apply Changes" button
- Center: pure black canvas, 3D box is open mailer style, white/light grey material, dimension annotation lines in blue
- Right panel: 3 tabs (Material/Inside/Finish), color swatch circles, texture preview square, roughness circular dial, collapsible sections
- Bottom toolbar: icon buttons in a dark pill container

**Image 3 (Agent morphing box):**
- Box changes to full wireframe style with bright blue (#2563eb) edge lines
- Lid separates upward from base — they are two separate objects floating apart
- Blue point lights create actual glow bleed around wireframe edges
- Right side: agent panel takes up ~30% of screen width
- Agent panel header: "PackQ AI BETA" with small BETA badge
- User message bubble: dark blue rounded rectangle, right-aligned
- AI thinking: "Thinking •••" with animated dot pulse
- Particle orb: ~120px circle of orbiting blue dots, centered in panel
- Status text below orb: grey, centered
- Input: full-width text field with blue circular send button

**Image 4 (Blank Dieline):**
- White/off-white canvas area with ruler on top and left
- Dieline is a cross/plus shape — center rectangle = front face, 4 panels extend out
- Each panel has small tab/flap extensions on corners
- Cut line: solid black
- Fold line: dashed grey (#888)
- Bleed: red dashed (#ef4444)
- Margin: green dashed (#22c55e)
- Safe zone: blue dashed (#3b82f6)
- Right panel: icon grid 3 columns, each icon white on dark bg, search bar at top
- Bottom legend bar showing line type key

**Image 5 (AI Designed Dieline):**
- Same dieline shape but filled dark (#111111 near-black background on all panels)
- Front/center panel: gold geometric leaf logo centered, "PUREVÉ" in gold serif caps below, "LUXURY SOAP" in smaller gold caps, thin gold horizontal rule
- Side panels: "PUREVÉ LUXURY SOAP" rotated 90°, same gold color
- Top panel: "NATURAL INGREDIENTS / PURE LUXURY" centered in gold
- Bottom panel: "HANDCRAFTED WITH CARE" + weight info
- Agent panel: user message matches what was typed, AI shows "Designing your luxury soap packaging...", then glowing blue cube animation, then "Here is your dieline design." + small dark thumbnail of finished design, then description text, then thumbs up/down/copy icons

**Image 6 (3D Preview):**
- Pure black background (#000000)
- 6 identical boxes in 2 rows of 3, each at slightly different angle
- Boxes: matte black, all faces visible, different rotations per box
- Gold logo + PUREVÉ text visible on front faces
- Very subtle floor reflection beneath each box
- No UI chrome — full bleed canvas, maybe just a back button

---

## Tech Stack
- React + Vite
- Three.js (3D box rendering)
- GSAP (animations and transitions)
- Tailwind CSS (styling)

## File Structure to Create
```
src/
  components/
    Sidebar.jsx
    Topbar.jsx
    BoxSelection.jsx
    Editor3D.jsx
    DiеlineEditor.jsx
    AIDesignedDieline.jsx
    ThreeDPreview.jsx
    AgentPanel.jsx
    TypingText.jsx
  hooks/
    useTypingEffect.js
  three/
    BoxScene.js
    PreviewScene.js
  App.jsx
  main.jsx
  index.css
```

---

## Design Tokens — Use Exactly These

```css
/* index.css — add to @layer base */
:root {
  --bg-primary: #0a0d14;
  --bg-secondary: #0f1422;
  --bg-card: #131929;
  --bg-card-hover: #1a2235;
  --bg-selected: #0d1f3c;
  --border-default: #1e2d45;
  --border-selected: #2563eb;
  --accent-blue: #2563eb;
  --accent-blue-glow: rgba(37, 99, 235, 0.4);
  --accent-blue-light: #3b82f6;
  --text-primary: #f1f5f9;
  --text-secondary: #94a3b8;
  --text-muted: #475569;
  --sidebar-width: 220px;
}

* { box-sizing: border-box; margin: 0; padding: 0; }
body { background: var(--bg-primary); color: var(--text-primary); font-family: 'Inter', sans-serif; overflow: hidden; }
```

Add Inter font to index.html:
```html
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap" rel="stylesheet">
```

---

## tailwind.config.js
```js
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        'bg-primary': '#0a0d14',
        'bg-secondary': '#0f1422',
        'bg-card': '#131929',
        'accent-blue': '#2563eb',
      }
    }
  },
  plugins: []
}
```

---

## App.jsx — Screen State Manager

```jsx
// Controls which screen is visible
// screens: 'selection' | 'editor3d' | 'dieline' | 'aidesign' | 'preview3d'
// Pass setScreen as prop to each component
```

State flow:
1. Start on `selection`
2. Click Mailer Box → transition to `editor3d`
3. User submits agent prompt in editor → box morphs → "Save" button appears → click Save → transition to `dieline`
4. User clicks "Design with AI" button → agent panel opens → user submits prompt → transition to `aidesign`
5. User clicks "3D Preview" in topbar → transition to `preview3d`

Use GSAP `gsap.to` with opacity and y-transform for screen transitions:
```js
// Fade out current screen
gsap.to(currentRef, { opacity: 0, y: -20, duration: 0.3, onComplete: () => setScreen(next) })
// Fade in new screen
gsap.fromTo(newRef, { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.4 })
```

---

## Screen 1 — BoxSelection.jsx

### Layout
- Full screen with Sidebar on left (220px) and main content area
- Main content has Topbar with search bar and notification bell
- Title "Box Types" with subtitle "Select a box type to start designing"
- Filter tabs: All Types | Retail Boxes | Mailer Boxes | Rigid Boxes | Drawer Boxes | Display Boxes
- 2×3 grid of box cards

### Box Cards Data
```js
const boxes = [
  { id: 'mailer', name: 'Mailer Box', desc: 'Perfect for e-commerce and subscription packaging', badge: 'Popular', clickable: true },
  { id: 'rigid', name: 'Rigid Box', desc: 'Premium packaging for luxury products and gifts', clickable: false },
  { id: 'drawer', name: 'Drawer Box', desc: 'Elegant packaging with drawer-style opening', clickable: false },
  { id: 'tuck', name: 'Tuck End Box', desc: 'Versatile box with tuck-in flaps for secure closure', clickable: false },
  { id: 'display', name: 'Display Box', desc: 'Perfect for retail display and point of sale', clickable: false },
  { id: 'pillow', name: 'Pillow Box', desc: 'Unique pillow-shaped box for special packaging', clickable: false },
]
```

### Card Styling
```
- Background: var(--bg-card)
- Border: 1px solid var(--border-default)
- Border-radius: 12px
- Padding: 0 (image fills top, text at bottom with 16px padding)
- Image area: 200px tall, centered box illustration
- On hover (clickable only): border-color → var(--border-selected), background → var(--bg-card-hover)
- Selected state: border: 2px solid var(--accent-blue), background: var(--bg-selected)
- Non-clickable: opacity: 0.5, cursor: not-allowed
- Popular badge: absolute top-right, background #2563eb, text white, font-size 11px, border-radius 20px, padding 3px 10px
- Arrow button bottom-right: 32x32px square, background #1e2d45, border-radius 8px
```

### Box Illustrations
Use inline SVG for each box type — draw simple 3D isometric box shapes in CSS/SVG. For the Mailer Box (the only important one), draw it open with a visible interior. Use dark grey (#1a1f2e) fills with blue (#2563eb) accent lines for interior.

### Sidebar Component
```
Width: 220px
Background: var(--bg-secondary)
Border-right: 1px solid var(--border-default)

Logo at top: Blue cube icon + "PackQ" text in white, font-weight 600

Nav items (with icons):
- Dashboard
- Projects  
- Templates
- Box Types (ACTIVE — blue background #1a2d4a, blue text, blue left border 3px)
- Designs
- 3D Renders
- Orders
- Team
- Settings

Bottom section:
- "Pro Plan" label, "Renews on Aug 12, 2024" subtitle
- Progress bar 75% filled in blue
- "Upgrade Plan" button — full width, blue background, white text, border-radius 8px

User row at very bottom:
- Circle avatar "JD" 
- Name "John Doe", email below
- Chevron right
```

---

## Screen 2 — Editor3D.jsx

### Layout
- Same Sidebar (now Designs is highlighted? No — keep Box Types active)
- New Topbar: breadcrumb "Dashboard > Projects > Subscription Box > Mailer Box", undo/redo icons, "Cloud Saved ✓" in green, Share button, Export button (blue)
- Left panel (300px): Dimensions
- Center: Three.js canvas
- Right panel (280px): Material / Inside / Finish tabs

### Left Panel — Dimensions
```
Title: "Dimensions"
Unit dropdown: mm

Fields (each with +/- buttons):
- Length (L): 250
- Width (W): 180  
- Height (H): 80
- Thickness: 2 mm

Small dieline preview at bottom (simple SVG cross shape)
"Apply Changes" button — full width blue
```

### Center — Three.js Box (BoxScene.js)

**Initial state:** Render an open mailer box in white/light grey corrugated style. The box sits on a dark stage with soft shadow. It is already open (lid lifted slightly). Dimension lines show 250mm, 180mm, 80mm.

**BoxScene.js implementation:**
```js
import * as THREE from 'three'
import { gsap } from 'gsap'

export function initBoxScene(canvas) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true })
  renderer.setSize(canvas.clientWidth, canvas.clientHeight)
  renderer.shadowMap.enabled = true
  
  const scene = new THREE.Scene()
  const camera = new THREE.PerspectiveCamera(45, canvas.clientWidth / canvas.clientHeight, 0.1, 100)
  camera.position.set(3, 2.5, 3)
  camera.lookAt(0, 0, 0)

  // Ambient + directional lights
  scene.add(new THREE.AmbientLight(0xffffff, 0.4))
  const dir = new THREE.DirectionalLight(0xffffff, 0.8)
  dir.position.set(5, 8, 5)
  scene.add(dir)

  // Box geometry — build from 5 BoxGeometry planes (bottom + 4 sides, lid separate)
  const mat = new THREE.MeshStandardMaterial({ color: 0xd4d8e0, roughness: 0.8 })
  
  // Bottom
  const bottom = new THREE.Mesh(new THREE.BoxGeometry(2.5, 0.05, 1.8), mat)
  bottom.position.y = 0
  scene.add(bottom)
  
  // Front side
  const front = new THREE.Mesh(new THREE.BoxGeometry(2.5, 0.8, 0.05), mat)
  front.position.set(0, 0.4, 0.9)
  scene.add(front)
  
  // Back, Left, Right similarly...
  
  // Lid — separate mesh, slightly lifted and rotated for "open" look
  const lid = new THREE.Mesh(new THREE.BoxGeometry(2.5, 0.05, 1.8), mat)
  lid.position.set(0, 0.85, -0.9)
  lid.rotation.x = -Math.PI * 0.35  // open angle
  scene.add(lid)

  // Animation loop
  function animate() {
    requestAnimationFrame(animate)
    renderer.render(scene, camera)
  }
  animate()

  // Expose morph function for agent prompt response
  function morphToTaller() {
    // Switch to wireframe blue glow material
    const wireframeMat = new THREE.MeshBasicMaterial({ 
      color: 0x2563eb, 
      wireframe: true 
    })
    // Add blue point lights for glow effect
    const glow = new THREE.PointLight(0x2563eb, 2, 5)
    glow.position.set(0, 1, 0)
    scene.add(glow)
    
    scene.children.forEach(child => {
      if (child.isMesh) child.material = wireframeMat
    })

    // GSAP animate height increase
    gsap.to(front.scale, { y: 1.6, duration: 1.2, ease: 'power2.inOut' })
    // After morph, switch back to solid material with updated dimensions
    gsap.delayedCall(1.5, () => {
      scene.children.forEach(child => {
        if (child.isMesh) child.material = mat
      })
      scene.remove(glow)
    })
  }

  return { morphToTaller }
}
```

### Right Panel — Material
```
Tabs: Material | Inside | Finish
Active tab underline in blue

Material section:
- Label: "Material"
- Dropdown: "White Corrugated"
- Color swatches: 6 circles (white selected with blue ring, kraft brown, dark grey, light grey, tan, copper)

Texture section:  
- Label: "Texture"
- Dropdown: "Light"
- Texture preview square (grey noise pattern)
- Roughness dial showing "25" — circular progress in blue

Collapsible sections below:
- Print Options ▾
- Edge Color ▾
- Environment ▾

Bottom: Preview button | Render button (blue)
```

### Bottom Toolbar
```
Icon buttons in a pill: Select (active, blue background) | Pan | Rotate | Zoom | Fit View | Measure
```

### Agent Panel for Screen 2
When user clicks an "AI" icon or the panel is open by default (match image 3):
- Panel slides in from right, width ~380px
- Header: "PackQ AI BETA" with refresh and close icons
- Shows user message: "make the box taller with a magnetic lid closure"
- Shows AI "Thinking..." with animated dots
- Then shows blue particle/energy animation (CSS animation — spinning blue dots)
- Then shows status text: "Adjusting box height and configuring magnetic lid closure..."
- Input field at bottom with send button

**Scripted trigger:** When user types anything and hits enter/send in the agent input:
1. Show "Thinking..." for 1.5s
2. Show particle animation for 1s
3. Show status text
4. Call `morphToTaller()` on the Three.js scene
5. Dimension values in left panel animate: Height 80 → 120
6. After 2s total: show "Save" button that was previously hidden

---

## Screen 3 — DiеlineEditor.jsx (Blank state)

Triggered when user clicks Save in Screen 2.

### Layout
- Same Sidebar
- New Topbar: "Projects > Luxury Box > Dieline Design", Save/Share/Export buttons, plus "Artboard | 3D Preview | Mockup" tabs on right
- Left panel: Dieline settings
- Center: Canvas with blank dieline SVG
- Right panel: Elements library

### Left Panel
```
Title: "Dieline"
Size Mode: Custom | Presets tabs

Dimensions:
W: 350 mm
H: 250 mm  
D: 120 mm
Link icon

Units dropdown: mm

Bleed & Margin:
- Bleed: 3mm (red dashed box icon)
- Margin: 6mm (green dashed)
- Safe Zone: 12mm (blue dashed)

Views checkboxes (all checked):
☑ Show Bleed
☑ Show Margin
☑ Show Safe Zone

Options:
☐ Show Dimensions

"Update Deline" button — blue, full width
```

### Center — Blank Dieline SVG
Draw the mailer box dieline as an SVG cross shape:
```
- Outer cut line: solid black 1px
- Fold lines: dashed grey
- Bleed: red dashed border (3mm outside cut)
- Margin: green dashed (6mm inside)
- Safe zone: blue dashed (12mm inside)
- Background: very light grey #f5f5f5
- Ruler along top and left edges (marks at 50mm intervals)
```

The shape should be a cross/plus pattern matching image 4 — a center rectangle (front face) with 4 panels extending out (top/bottom/left/right) and small flap tabs on each.

Add a "Design with AI" button floating in the center of the dieline canvas (blue, prominent).

### Right Panel — Elements Library
```
Tabs: Elements | Textures | Patterns | Uploads

Search bar: "Search 10,000+ elements"
Filter tags: Popular | Logo | Shapes | Icons
3-column grid of SVG icons (geometric shapes, logos, etc.)
Pagination: 1 2 3 ... 417 >
Label at bottom: "10,000+ Elements"
```

---

## Screen 4 — AIDesignedDieline.jsx

Triggered when user submits AI design prompt.

### What Changes from Screen 3
- Agent panel opens on right (same as Screen 2 agent panel style)
- User message: "luxury minimalist soap brand matte black gold"
- AI responds: "Designing your luxury soap packaging..."
- Blue glowing cube animation appears in chat
- Then: "Here is your dieline design." + thumbnail of finished design
- Then: "Matte black base with gold foil accents. Minimalist, elegant, and luxurious."
- Thumbs up / thumbs down / copy icons below response

**The dieline canvas transitions:**
Use GSAP to animate the dieline filling with the black+gold design:
1. First: background of center panel fades from white → dark (#1a1208)
2. Then: gold logo SVG fades in on front panel
3. Then: "PUREVÉ" text and "LUXURY SOAP" appears
4. Side panels fill with dark background
5. Top panel: "NATURAL INGREDIENTS / PURE LUXURY" text appears
6. Bottom panel: "HANDCRAFTED WITH CARE" appears

**Gold logo SVG to use in center panel:**
```svg
<svg viewBox="0 0 60 60">
  <!-- Leaf/botanical geometric icon -->
  <path d="M30 5 L50 20 L45 45 L30 55 L15 45 L10 20 Z" 
        fill="none" stroke="#c9a84c" stroke-width="1.5"/>
  <path d="M30 12 L44 23 L40 42 L30 50 L20 42 L16 23 Z" 
        fill="none" stroke="#c9a84c" stroke-width="1"/>
  <!-- Leaf lines inside -->
  <line x1="30" y1="12" x2="30" y2="50" stroke="#c9a84c" stroke-width="0.8"/>
  <line x1="16" y1="23" x2="44" y2="23" stroke="#c9a84c" stroke-width="0.8"/>
</svg>
```

**Typography on dieline (use actual text elements):**
- Brand name: "PUREVÉ" — font-size large, color #c9a84c, letter-spacing 0.3em, font-weight 300
- Subtitle: "LUXURY SOAP" — font-size small, color #c9a84c, letter-spacing 0.4em
- Gold separator line under subtitle
- Back panel: "NATURAL INGREDIENTS / PURE LUXURY"
- Side panels: "PUREVÉ LUXURY SOAP" rotated 90°

---

## Screen 5 — ThreeDPreview.jsx

Triggered when user clicks "3D Preview" tab in topbar.

### PreviewScene.js — Three.js Final Render
```js
// 6 boxes displayed in 2x3 grid arrangement
// Each box is a closed rigid box (not open)
// Material: MeshStandardMaterial, color: #111111, roughness: 0.15, metalness: 0.1
// Gold logo texture applied to front face using CanvasTexture

// Camera setup: PerspectiveCamera looking at center of grid
// Lighting: 3-point studio setup
//   - Key light: warm white, top-right
//   - Fill light: cool blue tint, left
//   - Rim light: bright white, behind

// Each box slowly rotates: rotation.y += 0.003 per frame

// Box positions (2 rows of 3):
// Row 1: (-2.5, 0.5, 0), (0, 0.5, 0), (2.5, 0.5, 0)
// Row 2: (-2.5, -1.5, 0), (0, -1.5, 0), (2.5, -1.5, 0)
// Different rotations for each to show different faces

// Ground plane reflection: MeshStandardMaterial with roughness 0.05, metalness 0.9
// Very subtle reflection of boxes below
```

**Canvas texture for black+gold design:**
```js
function createBoxTexture() {
  const canvas = document.createElement('canvas')
  canvas.width = 512
  canvas.height = 512
  const ctx = canvas.getContext('2d')
  
  // Background
  ctx.fillStyle = '#111111'
  ctx.fillRect(0, 0, 512, 512)
  
  // Gold logo area
  ctx.strokeStyle = '#c9a84c'
  ctx.lineWidth = 2
  // Draw simplified leaf icon
  ctx.beginPath()
  ctx.arc(256, 180, 60, 0, Math.PI * 2)
  ctx.stroke()
  
  // Brand name
  ctx.fillStyle = '#c9a84c'
  ctx.font = '500 42px serif'
  ctx.textAlign = 'center'
  ctx.letterSpacing = '8px'
  ctx.fillText('PUREVÉ', 256, 300)
  
  // Subtitle
  ctx.font = '300 18px sans-serif'
  ctx.fillText('LUXURY SOAP', 256, 330)
  
  // Gold line
  ctx.strokeStyle = '#c9a84c'
  ctx.lineWidth = 1
  ctx.beginPath()
  ctx.moveTo(196, 345)
  ctx.lineTo(316, 345)
  ctx.stroke()
  
  return new THREE.CanvasTexture(canvas)
}
```

---

## AgentPanel.jsx — Reusable Component

Used in both Screen 2 (3D editor) and Screen 4 (dieline designer).

```jsx
// Props: { isOpen, onClose, onSubmit, messages, isThinking }
// 
// Structure:
// - Header: "PackQ AI BETA" + refresh icon + X button
// - Messages list (scrollable)
//   - User messages: right-aligned, dark blue bubble
//   - AI messages: left-aligned with PackQ icon avatar
//   - Thinking state: "Thinking •••" with animated dots
//   - Particle animation: CSS keyframe spinning blue dots orb
// - Input area at bottom: text input + blue send button
// - Disclaimer: "AI can make mistakes. Check important info."
```

**Particle/orb animation (CSS):**
```css
@keyframes orbit {
  0% { transform: rotate(0deg) translateX(30px) rotate(0deg); opacity: 1; }
  100% { transform: rotate(360deg) translateX(30px) rotate(-360deg); opacity: 0.3; }
}

.particle {
  width: 4px;
  height: 4px;
  background: #2563eb;
  border-radius: 50%;
  position: absolute;
  animation: orbit 1.5s linear infinite;
}
/* Generate 12 particles with different animation-delay values */
```

---

## TypingText.jsx — Reusable Typing Animation

```jsx
// Props: { text, speed = 40, onComplete }
// Uses useEffect + setInterval to reveal text character by character
// Returns a <span> with the revealed text + blinking cursor
```

---

## useTypingEffect.js Hook
```js
// Takes: text string, speed in ms
// Returns: { displayText, isDone }
// Uses useState + useEffect with setInterval
```

---

## Transition Rules — Apply to Every Screen Change

All transitions use GSAP. Never use CSS transitions for screen changes.

```js
// Screen exit
gsap.to(exitRef.current, {
  opacity: 0,
  y: -15,
  duration: 0.25,
  ease: 'power2.in',
  onComplete: () => {
    setCurrentScreen(nextScreen)
  }
})

// Screen enter (call after setCurrentScreen in useEffect)
gsap.fromTo(enterRef.current,
  { opacity: 0, y: 15 },
  { opacity: 1, y: 0, duration: 0.35, ease: 'power2.out' }
)
```

Panel slide-in (Agent panel):
```js
gsap.fromTo(panelRef.current,
  { x: 380, opacity: 0 },
  { x: 0, opacity: 1, duration: 0.4, ease: 'power3.out' }
)
```

Dieline design fill animation sequence (Screen 4):
```js
const tl = gsap.timeline()
tl.to(dielineRef.current, { backgroundColor: '#111111', duration: 0.8 })
  .fromTo(logoRef.current, { opacity: 0, scale: 0.8 }, { opacity: 1, scale: 1, duration: 0.5 }, '+=0.3')
  .fromTo(brandNameRef.current, { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: 0.4 })
  .fromTo(subtitleRef.current, { opacity: 0 }, { opacity: 1, duration: 0.3 })
  .fromTo(sideTextsRef.current, { opacity: 0 }, { opacity: 1, duration: 0.4, stagger: 0.1 })
```

---

## Scripted Prompts — Exact Strings to Trigger Each Flow

Screen 2 agent (any input triggers the morph):
- Detection: `input.trim().length > 0` → trigger morph sequence
- Show exactly this as user message: whatever they typed (don't override)
- AI response is always the same scripted sequence

Screen 4 agent (any input triggers the design):
- Detection: `input.trim().length > 0` → trigger design sequence  
- AI response always: "Designing your luxury soap packaging..." → particle orb → "Here is your dieline design." → thumbnail → "Matte black base with gold foil accents. Minimalist, elegant, and luxurious."

---

## Critical UI Details — Do Not Miss These

1. **Scrollbars** — hide all scrollbars: `scrollbar-width: none` and `::-webkit-scrollbar { display: none }`
2. **Selection highlight** — `::selection { background: rgba(37,99,235,0.3) }`
3. **No border-radius** on inputs — use `border-radius: 8px` consistently
4. **Active nav item** — left border 3px solid #2563eb + background rgba(37,99,235,0.1)
5. **Button hover states** — all blue buttons darken to #1d4ed8 on hover
6. **Card hover** — transform: translateY(-2px) + box-shadow: 0 8px 24px rgba(0,0,0,0.3)
7. **Font weights** — headings 600, labels 500, body 400, muted 300
8. **Letter spacing** — all caps text gets letter-spacing: 0.05em
9. **Input fields** — background: #0a0d14, border: 1px solid #1e2d45, focus border: #2563eb
10. **The canvas background** in 3D editor — pure black #000000, not dark blue

---

## Quality Bar — How to Self-Check Each Screen

After building each screen, compare it side by side with the reference image and verify:

**Screen 1 checklist:**
- [ ] Sidebar exactly matches image 1 — logo, nav items, plan section, user row
- [ ] Card grid is 3 columns, 2 rows with correct spacing
- [ ] Mailer Box card has blue border glow and Popular badge
- [ ] All other 5 cards are visibly dimmed (opacity ~0.45)
- [ ] Filter tabs look exactly like image 1 — blue active pill, plain inactive

**Screen 2 checklist:**
- [ ] Left panel inputs have +/- buttons, not just a text field
- [ ] 3D box is clearly a mailer box shape — not a generic cube
- [ ] Box is open (lid at angle), not closed
- [ ] Dimension annotation lines visible (250mm, 180mm, 80mm)
- [ ] Material color swatches are circles, first one selected with blue ring
- [ ] Bottom toolbar icons in dark pill

**Screen 3 checklist (after agent triggers):**
- [ ] Box wireframe is bright blue, not grey or white
- [ ] Lid and base are separated (floating apart)
- [ ] Actual blue glow/light bleed around box edges
- [ ] Dimensions in left panel updated (height shows 120)
- [ ] Agent panel shows particle orb animation
- [ ] Save button appears after morph completes

**Screen 4 checklist:**
- [ ] Dieline cross shape is accurate — not a simple rectangle
- [ ] All 4 line types visible and color-coded
- [ ] Legend bar at bottom matches image 4
- [ ] Right panel shows icon grid with search

**Screen 5 checklist:**
- [ ] Dieline background is near-black, not white
- [ ] Gold color is warm gold (#c9a84c), not yellow
- [ ] Text on all panels visible and legible
- [ ] Agent thumbnail in chat panel shows the designed dieline

**Screen 6 checklist:**
- [ ] 6 boxes visible, 2×3 grid
- [ ] Each box has gold logo texture on front face
- [ ] Boxes have different rotation angles
- [ ] Floor reflection visible (subtle)
- [ ] Pure black background

---

## Build Order for Agent

Build in this exact order:
1. `index.css` with design tokens
2. `App.jsx` with screen state management
3. `Sidebar.jsx`  
4. `BoxSelection.jsx` (Screen 1) — get this pixel perfect first
5. `BoxScene.js` (Three.js) — basic box render
6. `Editor3D.jsx` (Screen 2) — wire up Three.js canvas
7. `AgentPanel.jsx` + `TypingText.jsx`
8. `useTypingEffect.js`
9. Connect agent panel to morphToTaller() in Screen 2
10. `DiеlineEditor.jsx` (Screen 3) — SVG dieline
11. `AIDesignedDieline.jsx` (Screen 4) — GSAP fill animation
12. `PreviewScene.js` + `ThreeDPreview.jsx` (Screen 5)
13. Wire all screen transitions in App.jsx
14. Final pass: spacing, font sizes, hover states

---

## What "Exactly Like the Images" Means

- Background is **very dark navy** (#0a0d14), not pure black and not grey
- Sidebar background is **slightly lighter** (#0f1422) than main canvas
- Cards have **no visible shadow** by default — only on hover
- The blue accent is **exactly #2563eb** — not a lighter or darker blue
- Text hierarchy: page titles are 24px/600, section labels 13px/500 uppercase, body 14px/400
- All spacing follows an 8px grid — padding is always a multiple of 8
- The Three.js box in Screen 2 should have **soft rim lighting** — a subtle bright edge on the top-right
- The wireframe glow in Screen 3 (agent morph) should have **actual blue point lights** in Three.js, not just wireframe color