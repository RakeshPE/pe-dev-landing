/**
 * PushEngage Developer Landing Page — Embeddable Widget
 * Light mode only. Inherits host site fonts.
 *
 * Usage:
 *   <div id="pe-dev-landing"></div>
 *   <script src="embed.js"><\/script>
 *
 * Generated: 2026-03-06T15:09:35.259Z
 */
(function() {
  'use strict';

  var container = document.getElementById('pe-dev-landing');
  if (!container) {
    console.warn('[PushEngage Embed] No element with id="pe-dev-landing" found.');
    return;
  }

  // Create Shadow DOM for CSS isolation
  var shadow = container.attachShadow({ mode: 'open' });

  // Inject styles
  var style = document.createElement('style');
  style.textContent = `
/* ── PushEngage Embed — Root Styles ── */
:host {
  display: block;
  font-family: inherit;
  color: var(--text-primary);
  background: var(--bg-root);
  line-height: 1.5;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}
:host *, :host *::before, :host *::after {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}
/* ================================================================
   PushEngage Developer Landing Page
   Light mode default (matching PushEngage marketing site brand)
   + Dark mode toggle
   Design tokens extracted from pushengage-theme v1.1.2
   ================================================================ */

/* ---- Theme Variables — Light Mode (Default) ---- */
:host {
  /* PushEngage Brand Colors (exact from _a.colors.scss) */
  --pe-blue: #3b43ff;
  --pe-blue-hover: #5158ff;
  --pe-blue-darker: #2a32d9;
  --pe-blue-rgb: 59, 67, 255;
  --pe-blue-50: #80acf0;
  --pe-blue-25: #bfd6f7;
  --pe-blue-10: #e6eefc;
  --pe-blue-5: #f2f7fd;
  --pe-gold: #ffd37d;
  --pe-gold-darker: #d4790d;
  --pe-green: #22c55e;
  --pe-green-bg: #dcfce7;

  /* Surfaces — Light Mode */
  --bg-root: #ffffff;
  --bg-surface: #fafafb;
  --bg-elevated: #f4f4f5;
  --bg-card: #ffffff;
  --bg-card-hover: #fafafb;
  --bg-code: #1a1b2e;
  --bg-nav: rgba(255, 255, 255, 0.85);

  /* Borders — Light Mode */
  --border-subtle: #f4f4f5;
  --border-default: #e2e2e5;
  --border-blue: rgba(59, 67, 255, 0.2);

  /* Text — Light Mode */
  --text-primary: #191a35;
  --text-secondary: #5e5f72;
  --text-muted: #babac2;
  --text-on-dark: #e8eaf0;

  /* Shadows — Light Mode (from _a.vars.scss) */
  --shadow: 0 5px 10px rgba(59, 67, 255, 0.06);
  --shadow-deep: 0 10px 30px rgba(25, 26, 53, 0.1);
  --shadow-card: 0 1px 3px rgba(25, 26, 53, 0.06), 0 4px 16px rgba(25, 26, 53, 0.04);
  --shadow-card-hover: 0 4px 12px rgba(25, 26, 53, 0.1), 0 12px 32px rgba(25, 26, 53, 0.06);
  --shadow-glow: 0 0 60px rgba(59, 67, 255, 0.08);

  /* Code Syntax (always dark code blocks) */
  --code-keyword: #c084fc;
  --code-string: #4ade80;
  --code-fn: #60a5fa;
  --code-prop: #e8eaf0;
  --code-comment: #6b7280;
  --code-number: #fb923c;
  --code-var: #e8eaf0;

  /* Typography (from _a.vars.scss) */
  --font-family: "Myriad Pro", "myriad-pro", system-ui, -apple-system, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif;
  --font-sans: 'Inter', var(--font-family);
  --font-mono: 'JetBrains Mono', 'Fira Code', 'SFMono-Regular', 'Cascadia Code', Consolas, monospace;
  --font-weight: 400;
  --font-weight-bold: 600;
  --line-height: 1.5;
  --heading-line-height: 1.2;

  /* Heading Sizes (from theme) */
  --h0: 3.25rem;
  --h1: 2.625rem;
  --h2: 2.25rem;
  --h3: 1.4375rem;
  --h4: 1.25rem;
  --font-size: clamp(1.0625rem, calc(0.75rem + 1vw), 1.125rem);

  /* Spacing (from _a.vars.scss) */
  --base-space: 1.5rem;
  --gutter: 3rem;
  --gutter-lg: 4rem;
  --gutter-xl: 5rem;
  --section-pad: 7rem;
  --container-max: 1140px;
  --container-pad: 1.5rem;

  /* Layout Widths (from theme) */
  --content-wide: 1140px;
  --content-width: 950px;
  --reading-width: 740px;

  /* Border Radius (from theme) */
  --radius-sm: 5px;
  --radius: 10px;
  --radius-lg: 16px;
  --radius-xl: 20px;

  /* Transitions (from _a.vars.scss) */
  --ease: cubic-bezier(0.4, 0, 0.2, 1);
  --duration: 0.2s;

  /* MCP Chat specific */
  --mcp-user-bg: rgba(59, 67, 255, 0.06);
  --mcp-user-border: rgba(59, 67, 255, 0.12);
  --mcp-ai-bg: #fafafb;
  --mcp-ai-border: #e2e2e5;

  /* Toggle icon */
  --toggle-icon: "🌙";
}

/* ---- Theme Variables — Dark Mode ---- */

/* ---- Reset & Base ---- */
*, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

img { max-width: 100%; display: block; }
a { color: inherit; text-decoration: none; }
button { font: inherit; cursor: pointer; border: none; background: none; }

.container {
  max-width: var(--container-max);
  margin: 0 auto;
  padding: 0 var(--container-pad);
}

/* ---- Section Helpers ---- */
.section-header {
  text-align: center;
  max-width: 640px;
  margin: 0 auto 4rem;
}

.section-tag {
  display: inline-block;
  font-family: var(--font-mono);
  font-size: 0.8125rem;
  font-weight: 500;
  color: var(--pe-blue);
  background: var(--pe-blue-5);
  border: 1px solid var(--border-blue);
  padding: 0.25rem 0.75rem;
  border-radius: 100px;
  margin-bottom: 1.25rem;
  letter-spacing: 0.02em;
  transition: background-color 0.3s var(--ease), border-color 0.3s var(--ease);
}

.section-tag-new {
  color: var(--pe-gold-darker);
  background: #fef5ec;
  border-color: rgba(212, 121, 13, 0.2);
}

.section-title {
  font-size: clamp(2rem, calc(1.5rem + 2.5vw), 3.25rem);
  font-weight: 800;
  line-height: 1.1;
  letter-spacing: -0.03em;
  margin-bottom: 1.25rem;
}

.section-subtitle {
  font-size: var(--font-size);
  color: var(--text-secondary);
  line-height: 1.6;
  max-width: 540px;
  margin: 0 auto;
}

/* Accent Text — Solid Colors (no gradients) */
.hero-title-gradient {
  color: var(--pe-blue-darker);
}

.title-gradient-gold {
  color: var(--pe-gold-darker);
}

/* ================================================================
   NAVIGATION
   ================================================================ */

.btn-ghost {
  font-size: 0.875rem;
  font-weight: 500;
  color: var(--text-secondary);
  padding: 0.4rem 0.75rem;
  transition: color var(--duration) var(--ease);
}
.btn-ghost:hover { color: var(--text-primary); }

/* Theme Toggle */

.btn-primary-sm {
  font-size: 0.8125rem;
  font-weight: 600;
  color: #fff;
  background: var(--pe-blue);
  padding: 0.5rem 1rem;
  min-height: 44px;
  display: inline-flex;
  align-items: center;
  border-radius: var(--radius-sm);
  transition: background var(--duration) var(--ease), transform var(--duration) var(--ease);
}
.btn-primary-sm:hover { background: var(--pe-blue-hover); transform: translateY(-1px); }

/* ================================================================
   HERO
   ================================================================ */
.hero {
  position: relative;
  padding: 5rem 0 var(--section-pad);
  overflow: hidden;
  background: linear-gradient(165deg, rgba(var(--pe-blue-rgb), 0.04) 0%, var(--bg-root) 40%, var(--bg-root) 100%);
  transition: background-color 0.3s var(--ease);
}

.hero-glow {
  position: absolute;
  top: -200px;
  left: 50%;
  transform: translateX(-50%);
  width: 900px;
  height: 700px;
  background: radial-gradient(ellipse at center, rgba(var(--pe-blue-rgb), 0.14) 0%, transparent 70%);
  pointer-events: none;
}

.hero-grid-bg {
  position: absolute;
  inset: 0;
  background-image:
    linear-gradient(rgba(25, 26, 53, 0.06) 1px, transparent 1px),
    linear-gradient(90deg, rgba(25, 26, 53, 0.06) 1px, transparent 1px);
  background-size: 64px 64px;
  mask-image: radial-gradient(ellipse at 50% 30%, black 20%, transparent 70%);
  -webkit-mask-image: radial-gradient(ellipse at 50% 30%, black 20%, transparent 70%);
  pointer-events: none;
}

.hero-inner {
  max-width: var(--container-max);
  margin: 0 auto;
  padding: 0 var(--container-pad);
  display: grid;
  grid-template-columns: minmax(0, 1.2fr) minmax(0, 1fr);
  gap: 3rem;
  align-items: center;
}

.hero-badge {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  font-family: var(--font-mono);
  font-size: 0.75rem;
  font-weight: 500;
  color: var(--pe-blue);
  background: rgba(var(--pe-blue-rgb), 0.06);
  border: 1px solid rgba(var(--pe-blue-rgb), 0.15);
  padding: 0.375rem 0.875rem;
  border-radius: 100px;
  margin-bottom: 2rem;
  transition: background-color 0.3s var(--ease), border-color 0.3s var(--ease);
}

.badge-dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: var(--pe-blue);
  animation: pulse 2s ease-in-out infinite;
}

@keyframes pulse {
  0%, 100% { opacity: 1; box-shadow: 0 0 0 0 rgba(var(--pe-blue-rgb), 0.4); }
  50% { opacity: 0.8; box-shadow: 0 0 0 6px rgba(var(--pe-blue-rgb), 0); }
}

.hero-title {
  font-size: clamp(2.75rem, calc(2rem + 4vw), 4.5rem);
  font-weight: 800;
  line-height: 1.08;
  letter-spacing: -0.035em;
  margin-bottom: 1.5rem;
}

.hero-subtitle {
  font-size: var(--font-size);
  color: #4a4b62;
  line-height: 1.7;
  margin-bottom: 2rem;
  max-width: 540px;
}

.hero-ctas {
  display: flex;
  gap: 0.75rem;
  margin-bottom: 1.25rem;
  flex-wrap: wrap;
}

.btn-primary {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  font-size: 0.9375rem;
  font-weight: 600;
  color: #fff;
  background: var(--pe-blue);
  padding: 0.75rem 1.5rem;
  border-radius: var(--radius);
  transition: all var(--duration) var(--ease);
  box-shadow: 0 0 24px rgba(var(--pe-blue-rgb), 0.2);
}
.btn-primary:hover {
  background: var(--pe-blue-hover);
  transform: translateY(-2px);
  box-shadow: 0 0 40px rgba(var(--pe-blue-rgb), 0.3);
}

.btn-outline {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  font-size: 0.9375rem;
  font-weight: 600;
  color: var(--text-primary);
  background: transparent;
  border: 1px solid var(--border-default);
  padding: 0.75rem 1.5rem;
  border-radius: var(--radius);
  transition: all var(--duration) var(--ease);
}
.btn-outline:hover {
  border-color: var(--pe-blue);
  color: var(--pe-blue);
  background: rgba(var(--pe-blue-rgb), 0.04);
}

.btn-lg { padding: 0.875rem 2rem; font-size: 1rem; }

.hero-note {
  font-size: 0.8125rem;
  color: #71728a;
  font-family: var(--font-mono);
}

/* Hero Code Block */
.hero-code { position: relative; min-width: 0; }

.code-window {
  background: var(--bg-code);
  border: 1px solid var(--border-default);
  border-radius: var(--radius-lg);
  overflow: hidden;
  transition: border-color 0.3s var(--ease);
}

.code-window-compact .code-block {
  max-height: 420px;
  overflow-y: auto;
}

.code-window-bar {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  padding: 0.75rem 1rem;
  background: rgba(255,255,255,0.03);
  border-bottom: 1px solid rgba(255,255,255,0.06);
}

.code-window-dots {
  display: flex;
  gap: 6px;
}
.code-window-dots span {
  width: 10px;
  height: 10px;
  border-radius: 50%;
}
.code-window-dots span:first-child { background: #ff5f57; }
.code-window-dots span:nth-child(2) { background: #febc2e; }
.code-window-dots span:last-child { background: #28c840; }

.code-window-title {
  font-family: var(--font-mono);
  font-size: 0.75rem;
  color: #6b7280;
  flex: 1;
}

/* Copy Button */
.code-copy-btn {
  margin-left: auto;
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  padding: 0.25rem 0.5rem;
  border: 1px solid rgba(255,255,255,0.1);
  border-radius: 4px;
  background: rgba(255,255,255,0.04);
  color: #6b7280;
  font-family: var(--font-mono);
  font-size: 0.6875rem;
  cursor: pointer;
  transition: all 0.2s var(--ease);
  white-space: nowrap;
}
.code-copy-btn:hover {
  background: rgba(255,255,255,0.08);
  color: #9ca3af;
  border-color: rgba(255,255,255,0.15);
}
.code-copy-btn.copied {
  color: var(--pe-green);
  border-color: rgba(34,197,94,0.3);
  background: rgba(34,197,94,0.08);
}
.code-copy-btn svg { width: 14px; height: 14px; flex-shrink: 0; }

.code-block {
  padding: 1.25rem 1.5rem;
  margin: 0;
  font-family: var(--font-mono);
  font-size: 0.8125rem;
  line-height: 1.7;
  color: #9ca3af;
  overflow-x: auto;
}

.code-block code { font-family: inherit; }

/* Syntax Highlighting (always on dark bg) */
.code-keyword { color: var(--code-keyword); }
.code-string { color: var(--code-string); }
.code-fn { color: var(--code-fn); }
.code-prop { color: var(--code-prop); }
.code-comment { color: var(--code-comment); font-style: italic; }
.code-number { color: var(--code-number); }
.code-var { color: var(--code-var); }
.code-success { color: #4ade80; font-weight: 600; }

/* Floating Notification */
.hero-notification {
  position: absolute;
  bottom: -20px;
  right: -16px;
  display: flex;
  align-items: flex-start;
  gap: 0.75rem;
  background: #fff;
  color: #191a35;
  padding: 0.875rem 1rem;
  border-radius: var(--radius);
  box-shadow: 0 8px 32px rgba(25, 26, 53, 0.15), 0 0 0 1px rgba(25, 26, 53, 0.05);
  max-width: 300px;
  animation: float 3s ease-in-out infinite;
}

@keyframes float {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-8px); }
}

.notif-icon { flex-shrink: 0; margin-top: 2px; }
.notif-content { display: flex; flex-direction: column; gap: 1px; }
.notif-app { font-size: 0.6875rem; font-weight: 600; text-transform: uppercase; letter-spacing: 0.04em; color: #666; }
.notif-title { font-size: 0.8125rem; font-weight: 600; color: #191a35; }
.notif-
.notif-time { font-size: 0.6875rem; color: #999; flex-shrink: 0; margin-top: 2px; }

/* ================================================================
   SOCIAL PROOF
   ================================================================ */
.social-proof {
  padding: 3.5rem 0;
  border-top: 1px solid var(--border-subtle);
  border-bottom: 1px solid var(--border-subtle);
  background: var(--bg-surface);
  transition: background-color 0.3s var(--ease), border-color 0.3s var(--ease);
}

.social-proof-label {
  text-align: center;
  font-size: 0.8125rem;
  font-weight: 500;
  color: var(--text-muted);
  text-transform: uppercase;
  letter-spacing: 0.1em;
  margin-bottom: 2rem;
}

.logo-row {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 3rem;
  flex-wrap: wrap;
}

.logo-item span {
  font-size: 1.125rem;
  font-weight: 700;
  color: var(--text-muted);
  letter-spacing: 0.02em;
  opacity: 0.6;
  transition: opacity var(--duration) var(--ease);
}
.logo-item:hover span { opacity: 0.9; }

/* ================================================================
   MULTI-PLATFORM SDKs
   ================================================================ */
.sdks { padding: var(--section-pad) 0; }

.sdk-tabs-container { max-width: 800px; margin: 0 auto; }

.sdk-tabs {
  display: flex;
  margin-bottom: -1px;
  overflow-x: auto;
  border-bottom: 1px solid var(--border-default);
  -ms-overflow-style: none;
  scrollbar-width: none;
}
.sdk-tabs::-webkit-scrollbar { display: none; }

.sdk-tab {
  font-family: var(--font-mono);
  font-size: 0.875rem;
  font-weight: 600;
  color: var(--text-secondary);
  padding: 0.75rem 1.5rem;
  border-bottom: 2px solid transparent;
  white-space: nowrap;
  cursor: pointer;
  transition: all var(--duration) var(--ease);
}
.sdk-tab:hover {
  color: var(--text-primary);
  background: var(--bg-elevated);
  border-radius: 6px 6px 0 0;
}
.sdk-tab.active {
  color: var(--pe-blue);
  font-weight: 700;
  border-bottom-color: var(--pe-blue);
  border-bottom-width: 3px;
}

.sdk-panel { display: none; }
.sdk-panel.active { display: block; animation: fadeIn 0.3s var(--ease); }

@keyframes fadeIn {
  from { opacity: 0; transform: translateY(8px); }
  to { opacity: 1; transform: translateY(0); }
}

.platform-badges {
  display: flex;
  justify-content: center;
  gap: 1rem;
  margin-top: 3rem;
  flex-wrap: wrap;
}

.platform-badge {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  font-size: 0.8125rem;
  font-weight: 500;
  color: var(--text-secondary);
  background: var(--bg-elevated);
  border: 1px solid var(--border-subtle);
  padding: 0.5rem 1rem;
  border-radius: 100px;
  transition: background-color 0.3s var(--ease), border-color 0.3s var(--ease);
}
.platform-badge svg { color: var(--pe-blue); }

/* ================================================================
   CAMPAIGN AUTOMATION
   ================================================================ */
.campaigns {
  padding: var(--section-pad) 0;
  background: var(--bg-surface);
  border-top: 1px solid var(--border-subtle);
  border-bottom: 1px solid var(--border-subtle);
  transition: background-color 0.3s var(--ease), border-color 0.3s var(--ease);
}

.campaign-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1.5rem;
  margin-bottom: 3rem;
}

.campaign-card {
  background: var(--bg-card);
  border: 1px solid var(--border-default);
  border-radius: var(--radius-lg);
  overflow: hidden;
  display: flex;
  flex-direction: column;
  transition: all var(--duration) var(--ease);
  box-shadow: var(--shadow-card);
}
.campaign-card:hover {
  border-color: var(--border-blue);
  box-shadow: var(--shadow-card-hover);
}

.campaign-card-header { padding: 1.75rem 1.75rem 1.25rem; }

.campaign-icon {
  width: 40px;
  height: 40px;
  border-radius: var(--radius-sm);
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 1rem;
}

.campaign-icon-drip { background: var(--pe-blue-10); color: var(--pe-blue); }
.campaign-icon-trigger { background: #fef5ec; color: var(--pe-gold-darker); }

.campaign-card h3 { font-size: 1.25rem; font-weight: 700; margin-bottom: 0.5rem; letter-spacing: -0.01em; }
.campaign-card p { font-size: 0.9375rem; color: var(--text-secondary); line-height: 1.5; }

.campaign-card .code-window {
  border-radius: 0;
  border: none;
  border-top: 1px solid var(--border-subtle);
  flex: 1;
}

/* Campaign Types */
.campaign-types {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 1.5rem;
}

.campaign-type {
  padding: 1.5rem;
  background: var(--bg-card);
  border: 1px solid var(--border-subtle);
  border-radius: var(--radius);
  transition: all var(--duration) var(--ease);
}
.campaign-type:hover { border-color: var(--border-default); box-shadow: var(--shadow-card); }

.ct-number { font-family: var(--font-mono); font-size: 0.75rem; font-weight: 600; color: var(--pe-blue); margin-bottom: 0.75rem; }
.campaign-type h4 { font-size: 1rem; font-weight: 700; margin-bottom: 0.5rem; }
.campaign-type p { font-size: 0.8125rem; color: var(--text-secondary); line-height: 1.5; }

/* ================================================================
   SMART SEGMENTATION
   ================================================================ */
.segments { padding: var(--section-pad) 0; }

.segments-layout {
  display: grid;
  grid-template-columns: 1fr 1.2fr;
  gap: 4rem;
  align-items: center;
}

.segments-content .section-tag { display: inline-block; }
.segments-content .section-title { text-align: left; margin-bottom: 1rem; }
.segments-content .section-subtitle { text-align: left; margin: 0 0 2rem; max-width: 100%; }

.segment-features { display: flex; flex-direction: column; gap: 0.75rem; }

.segment-feature {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  font-size: 0.9375rem;
  color: var(--text-secondary);
}
.segment-feature svg { flex-shrink: 0; }

/* ================================================================
   MCP SERVER
   ================================================================ */
/* ================================================================
   JOURNEY BUILDER
   ================================================================ */
.journeys {
  padding: var(--section-pad) 0;
  background: var(--bg-root);
  transition: background-color 0.3s var(--ease);
}

.journey-flow {
  max-width: 900px;
  margin: 0 auto 4rem;
}

.journey-timeline {
  display: flex;
  align-items: flex-start;
  gap: 0;
  position: relative;
}

.journey-step {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  position: relative;
  z-index: 1;
}

.journey-step-dot {
  width: 16px;
  height: 16px;
  border-radius: 50%;
  margin-bottom: 1rem;
  position: relative;
  z-index: 2;
}

.journey-step-dot::after {
  content: '';
  position: absolute;
  inset: -4px;
  border-radius: 50%;
  border: 2px solid transparent;
}

.journey-step-trigger {
  background: var(--pe-blue);
  box-shadow: 0 0 0 4px rgba(var(--pe-blue-rgb), 0.15);
}

.journey-step-action {
  background: #4ade80;
  box-shadow: 0 0 0 4px rgba(74, 222, 128, 0.15);
}

.journey-step-wait {
  background: var(--pe-gold);
  box-shadow: 0 0 0 4px rgba(255, 211, 125, 0.2);
}

.journey-connector {
  flex: 0 0 auto;
  width: 40px;
  height: 2px;
  background: var(--border-default);
  margin-top: 7px;
  position: relative;
  z-index: 0;
}

.journey-step-content {
  max-width: 150px;
}

.journey-step-label {
  display: inline-block;
  font-family: var(--font-mono);
  font-size: 0.6875rem;
  font-weight: 500;
  color: var(--text-muted);
  background: var(--bg-elevated);
  border: 1px solid var(--border-default);
  padding: 0.125rem 0.5rem;
  border-radius: 100px;
  margin-bottom: 0.5rem;
  transition: background-color 0.3s var(--ease), border-color 0.3s var(--ease);
}

.journey-step-content h4 {
  font-size: 0.875rem;
  font-weight: 600;
  color: var(--text-primary);
  margin-bottom: 0.25rem;
}

.journey-step-content p {
  font-size: 0.75rem;
  color: var(--text-secondary);
  line-height: 1.5;
}

.journey-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 2rem;
  margin-bottom: 4rem;
}

.journey-card {
  display: flex;
  flex-direction: column;
}

.journey-card-header {
  padding: 2rem 2rem 1.5rem;
  background: var(--bg-card);
  border: 1px solid var(--border-default);
  border-bottom: none;
  border-radius: var(--radius-lg) var(--radius-lg) 0 0;
  transition: background-color 0.3s var(--ease), border-color 0.3s var(--ease);
}

.journey-card-header h3 {
  font-size: 1.25rem;
  font-weight: 700;
  margin: 1rem 0 0.5rem;
}

.journey-card-header p {
  font-size: 0.875rem;
  color: var(--text-secondary);
  line-height: 1.6;
}

.journey-card .code-window {
  border-radius: 0 0 var(--radius-lg) var(--radius-lg);
  flex: 1;
}

.journey-card .code-window-compact .code-block {
  max-height: 380px;
  overflow-y: auto;
}

.mcp {
  padding: var(--section-pad) 0;
  background: var(--bg-surface);
  border-top: 1px solid var(--border-subtle);
  border-bottom: 1px solid var(--border-subtle);
  position: relative;
  overflow: hidden;
  transition: background-color 0.3s var(--ease);
}

.mcp::before {
  content: '';
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  width: 600px;
  height: 600px;
  background: radial-gradient(ellipse, rgba(255, 211, 125, 0.04) 0%, transparent 70%);
  pointer-events: none;
}

.mcp-layout {
  display: grid;
  grid-template-columns: 1.2fr 1fr;
  gap: 2rem;
  margin-bottom: 3rem;
  align-items: start;
}

.mcp-code-area .code-window { max-height: 540px; overflow: hidden; }
.mcp-code-area .code-block { max-height: 480px; overflow-y: auto; }

.mcp-conversation {
  background: var(--bg-card);
  border: 1px solid var(--border-default);
  border-radius: var(--radius-lg);
  overflow: hidden;
  box-shadow: var(--shadow-card);
  transition: background-color 0.3s var(--ease), border-color 0.3s var(--ease);
}

.mcp-chat-header {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.875rem 1.25rem;
  font-family: var(--font-mono);
  font-size: 0.75rem;
  font-weight: 500;
  color: var(--text-muted);
  background: var(--bg-elevated);
  border-bottom: 1px solid var(--border-subtle);
  transition: background-color 0.3s var(--ease);
}

.mcp-chat-dot { width: 8px; height: 8px; border-radius: 50%; background: var(--pe-green); animation: pulse 2s ease-in-out infinite; }

.mcp-messages { padding: 1.25rem; display: flex; flex-direction: column; gap: 1.25rem; }

.mcp-msg { padding: 1rem; border-radius: var(--radius); font-size: 0.875rem; line-height: 1.6; }

.mcp-msg-user {
  background: var(--mcp-user-bg);
  border: 1px solid var(--mcp-user-border);
}

.mcp-msg-ai {
  background: var(--mcp-ai-bg);
  border: 1px solid var(--mcp-ai-border);
  color: var(--text-secondary);
}

.mcp-role {
  display: block;
  font-family: var(--font-mono);
  font-size: 0.6875rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  margin-bottom: 0.5rem;
  color: var(--text-muted);
}
.mcp-msg-user .mcp-role { color: var(--pe-blue); }
.mcp-msg-ai .mcp-role { color: var(--pe-green); }

.mcp-actions { margin: 0.75rem 0; display: flex; flex-direction: column; gap: 0.375rem; }

.mcp-action {
  display: flex;
  align-items: flex-start;
  gap: 0.5rem;
  font-family: var(--font-mono);
  font-size: 0.8125rem;
  color: var(--text-secondary);
}
.mcp-action-icon { color: var(--pe-green); font-weight: 700; flex-shrink: 0; margin-top: 1px; }

.mcp-action code {
  font-family: var(--font-mono);
  background: var(--pe-blue-10);
  color: var(--pe-blue);
  padding: 0.125rem 0.375rem;
  border-radius: 3px;
  font-size: 0.75rem;
}

.mcp-capabilities {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1.5rem;
}

.mcp-cap {
  padding: 1.5rem;
  background: var(--bg-card);
  border: 1px solid var(--border-subtle);
  border-radius: var(--radius);
  box-shadow: var(--shadow-card);
  transition: all var(--duration) var(--ease);
}
.mcp-cap:hover { border-color: var(--border-blue); box-shadow: var(--shadow-card-hover); }
.mcp-cap h4 { font-size: 1rem; font-weight: 700; margin-bottom: 0.5rem; }
.mcp-cap p { font-size: 0.8125rem; color: var(--text-secondary); line-height: 1.5; }

.mcp-platforms {
  margin-top: 3rem;
  text-align: center;
}
.mcp-platforms-label {
  font-size: 0.8125rem;
  font-weight: 600;
  color: var(--text-muted);
  text-transform: uppercase;
  letter-spacing: 0.05em;
  margin-bottom: 1.25rem;
}
.mcp-platform-badges {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 0.75rem;
}
.mcp-platform-badge {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  font-size: 0.8125rem;
  font-weight: 600;
  color: var(--text-secondary);
  background: var(--bg-elevated);
  padding: 0.5rem 1rem;
  border-radius: 999px;
  border: 1px solid var(--border-subtle);
  transition: all var(--duration) var(--ease);
}
.mcp-platform-badge:hover {
  color: var(--text-primary);
  border-color: var(--pe-blue);
  background: var(--bg-card);
}
.mcp-platform-badge svg {
  color: var(--pe-blue);
  flex-shrink: 0;
}

/* ================================================================
   DEVELOPER EXPERIENCE
   ================================================================ */
.devex { padding: var(--section-pad) 0; }

.devex-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 1.25rem;
  align-items: stretch;
}

.devex-card {
  background: var(--bg-card);
  border: 1px solid var(--border-subtle);
  border-radius: var(--radius);
  padding: 1.5rem;
  display: flex;
  flex-direction: column;
  box-shadow: var(--shadow-card);
  transition: all var(--duration) var(--ease);
}
.devex-card:hover {
  border-color: var(--border-default);
  transform: translateY(-2px);
  box-shadow: var(--shadow-card-hover);
}

.devex-card-icon {
  width: 40px;
  height: 40px;
  border-radius: var(--radius-sm);
  background: var(--pe-blue-10);
  color: var(--pe-blue);
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 1rem;
}

.devex-card h4 { font-size: 1rem; font-weight: 700; margin-bottom: 0.5rem; }
.devex-card p { font-size: 0.8125rem; color: var(--text-secondary); line-height: 1.5; flex-grow: 1; }

/* ================================================================
   PRICING
   ================================================================ */
.pricing {
  padding: var(--section-pad) 0;
  background: var(--bg-surface);
  border-top: 1px solid var(--border-subtle);
  border-bottom: 1px solid var(--border-subtle);
  transition: background-color 0.3s var(--ease);
}

.pricing-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 1.25rem;
  align-items: stretch;
}

.pricing-card {
  background: var(--bg-card);
  border: 1px solid var(--border-subtle);
  border-radius: var(--radius-lg);
  padding: 2rem 1.5rem;
  display: flex;
  flex-direction: column;
  position: relative;
  box-shadow: var(--shadow-card);
  transition: all var(--duration) var(--ease);
}
.pricing-card:hover { border-color: var(--border-default); box-shadow: var(--shadow-card-hover); }

.pricing-card-featured {
  border-color: var(--pe-blue);
  box-shadow: 0 0 48px rgba(var(--pe-blue-rgb), 0.1);
}
.pricing-card-featured:hover { border-color: var(--pe-blue-hover); }

.pricing-popular-badge {
  position: absolute;
  top: -12px;
  left: 50%;
  transform: translateX(-50%);
  font-family: var(--font-mono);
  font-size: 0.6875rem;
  font-weight: 600;
  color: #fff;
  background: var(--pe-blue);
  padding: 0.25rem 0.75rem;
  border-radius: 100px;
  white-space: nowrap;
}

.pricing-card-header { margin-bottom: 1.5rem; }
.pricing-card h3 { font-size: 1.125rem; font-weight: 700; margin-bottom: 0.75rem; }
.pricing-price { display: flex; align-items: baseline; gap: 0.25rem; margin-bottom: 0.5rem; }
.pricing-amount { font-size: 2.5rem; font-weight: 800; letter-spacing: -0.03em; line-height: 1; }
.pricing-period { font-size: 0.875rem; color: var(--text-muted); }
.pricing-desc { font-size: 0.8125rem; color: var(--text-secondary); line-height: 1.4; }

.pricing-features { flex-grow: 1; display: flex; flex-direction: column; gap: 0.625rem; margin-bottom: 1.5rem; }
.pricing-feature { display: flex; align-items: center; gap: 0.5rem; font-size: 0.8125rem; color: var(--text-secondary); }
.pricing-feature svg { flex-shrink: 0; }

.pricing-cta {
  display: block;
  text-align: center;
  font-size: 0.875rem;
  font-weight: 600;
  color: var(--text-primary);
  border: 1px solid var(--border-default);
  padding: 0.75rem;
  border-radius: var(--radius);
  margin-top: auto;
  transition: all var(--duration) var(--ease);
}
.pricing-cta:hover { border-color: var(--pe-blue); color: var(--pe-blue); }

.pricing-cta-featured { background: var(--pe-blue); border-color: var(--pe-blue); color: #fff; }
.pricing-cta-featured:hover { background: var(--pe-blue-hover); border-color: var(--pe-blue-hover); color: #fff; }

/* ================================================================
   FINAL CTA
   ================================================================ */
.final-cta { padding: var(--section-pad) 0; }

.cta-card {
  position: relative;
  text-align: center;
  padding: 4rem 2rem;
  background: var(--pe-blue-5);
  border: 1px solid var(--border-blue);
  border-radius: var(--radius-xl);
  overflow: hidden;
  transition: background-color 0.3s var(--ease), border-color 0.3s var(--ease);
}

.cta-glow {
  position: absolute;
  top: -100px;
  left: 50%;
  transform: translateX(-50%);
  width: 500px;
  height: 400px;
  background: radial-gradient(ellipse, rgba(var(--pe-blue-rgb), 0.08) 0%, transparent 70%);
  pointer-events: none;
}

.cta-title {
  font-size: clamp(2rem, calc(1.5rem + 2vw), 3rem);
  font-weight: 800;
  line-height: 1.1;
  letter-spacing: -0.03em;
  margin-bottom: 1rem;
  position: relative;
}

.cta-subtitle {
  font-size: var(--font-size);
  color: var(--text-secondary);
  max-width: 500px;
  margin: 0 auto 2rem;
  line-height: 1.6;
  position: relative;
}

.cta-terminal { max-width: 700px; margin: 0 auto 2.5rem; position: relative; }
.terminal-block { text-align: left; }

.cta-buttons { display: flex; justify-content: center; gap: 0.75rem; position: relative; flex-wrap: wrap; }

/* ================================================================
   SCREEN-READER / LLM ONLY (visually hidden, crawlable)
   ================================================================ */
.sr-only {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border: 0;
}

/* ================================================================
   FOOTER
   ================================================================ */

/* ================================================================
   SCROLL ANIMATIONS
   ================================================================ */
[data-animate] {
  opacity: 0;
  transform: translateY(24px);
  transition: opacity 0.6s var(--ease), transform 0.6s var(--ease);
}
[data-animate].is-visible { opacity: 1; transform: translateY(0); }
[data-animate-delay="1"] { transition-delay: 0.1s; }
[data-animate-delay="2"] { transition-delay: 0.2s; }
[data-animate-delay="3"] { transition-delay: 0.3s; }
[data-animate-delay="4"] { transition-delay: 0.4s; }
[data-animate-delay="5"] { transition-delay: 0.5s; }
[data-animate-delay="6"] { transition-delay: 0.6s; }
[data-animate-delay="7"] { transition-delay: 0.7s; }

/* ================================================================
   RESPONSIVE — Tablet (< 1099px)
   ================================================================ */
@media (max-width: 1099px) {
  :host { --section-pad: 5rem; }

  .hero-inner { grid-template-columns: minmax(0, 1fr); gap: 3rem; }
  .hero-content { text-align: center; }
  .hero-subtitle { margin-left: auto; margin-right: auto; }
  .hero-ctas { justify-content: center; }
  .hero-note { text-align: center; }
  .hero-code { max-width: 700px; margin: 0 auto; }
  .hero-notification { right: 0; }

  .campaign-grid { grid-template-columns: 1fr; }
  .campaign-types { grid-template-columns: repeat(2, 1fr); }

  .journey-grid { grid-template-columns: 1fr; }
  .journey-timeline { flex-wrap: wrap; justify-content: center; gap: 0.5rem; }
  .journey-connector { width: 24px; }
  .journey-step-content { max-width: 120px; }

  .segments-layout { grid-template-columns: minmax(0, 1fr); gap: 2.5rem; }
  .segments-content .section-title,
  .segments-content .section-subtitle { text-align: center; }
  .segments-content { text-align: center; }
  .segment-features { align-items: center; }

  .mcp-layout { grid-template-columns: minmax(0, 1fr); }
  .devex-grid { grid-template-columns: repeat(2, 1fr); }
  .pricing-grid { grid-template-columns: repeat(2, 1fr); }
  .mcp-capabilities { grid-template-columns: repeat(2, 1fr); }

  
  
}

/* ================================================================
   RESPONSIVE — Mobile (< 670px)
   ================================================================ */
@media (max-width: 670px) {
  :host { --section-pad: 3.5rem; --container-pad: 1rem; }

  
  
  

  .hero { padding-top: 3rem; }
  .hero-title { font-size: clamp(1.75rem, calc(1rem + 4vw), 3rem); overflow-wrap: break-word; word-wrap: break-word; }
  .hero-content { min-width: 0; }
  .hero-code { min-width: 0; max-width: 100%; overflow: hidden; }
  .hero-code .code-block { overflow-x: auto; }

  .hero-notification { position: relative; bottom: auto; right: auto; margin-top: 1rem; max-width: 100%; }

  .sdk-tab { padding: 0.625rem 0.75rem; font-size: 0.75rem; min-height: 44px; display: inline-flex; align-items: center; }

  .segments-code { min-width: 0; max-width: 100%; overflow: hidden; }
  .mcp-code-area { min-width: 0; max-width: 100%; overflow: hidden; }
  .mcp-conversation { min-width: 0; max-width: 100%; overflow: hidden; }

  .journey-timeline { flex-direction: column; align-items: flex-start; }
  .journey-step { flex-direction: row; align-items: flex-start; text-align: left; gap: 1rem; }
  .journey-step-content { max-width: 100%; }
  .journey-connector { width: 2px; height: 24px; margin-left: 7px; }
  .journey-grid { grid-template-columns: 1fr; }
  .journey-card-header { padding: 1.5rem; }
  .journey-card .code-window-compact .code-block { max-height: none; }

  .campaign-types { grid-template-columns: 1fr; }
  .devex-grid { grid-template-columns: 1fr; }
  .pricing-grid { grid-template-columns: 1fr; }
  .mcp-capabilities { grid-template-columns: 1fr; }

  
  

  .code-block { font-size: 0.75rem; padding: 1rem; }
  .cta-card { padding: 3rem 1.5rem; }
  .logo-row { gap: 1.5rem; }
}

/* ================================================================
   SCROLLBAR
   ================================================================ */
::-webkit-scrollbar { width: 6px; height: 6px; }
::-webkit-scrollbar-track { background: transparent; }
::-webkit-scrollbar-thumb { background: var(--border-default); border-radius: 3px; }
::-webkit-scrollbar-thumb:hover { background: var(--text-muted); }
.code-block::-webkit-scrollbar { height: 4px; }
.code-block::-webkit-scrollbar-thumb { background: rgba(255,255,255,0.08); }
`;
  shadow.appendChild(style);

  // Inject content
  var wrapper = document.createElement('div');
  wrapper.className = 'pe-embed-root';
  wrapper.innerHTML = `  <section class="hero" aria-label="Push Notification API for Developers — Hero">
    <div class="hero-glow"></div>
    <div class="hero-grid-bg"></div>
    <div class="hero-inner">
      <div class="hero-content">
        <div class="hero-badge">
          <span class="badge-dot"></span>
          Now with App Push SDKs for iOS, Android & React Native
        </div>
        <h1 class="hero-title">
          Bring users back<br>
          <span class="hero-title-gradient">with code</span>
        </h1>
        <p class="hero-subtitle">
          When users go silent, you need a way to pull them back — without
          building notification infra from scratch. PushEngage gives you a REST API
          and native SDKs to send targeted push notifications across web and mobile
          in minutes, not months.
        </p>
        <div class="hero-ctas">
          <a href="#" class="btn-primary">
            Get API Key
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M3 8h10m0 0L9 4m4 4L9 12" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>
          </a>
          <a href="#" class="btn-outline">
            Documentation
          </a>
        </div>
        <p class="hero-note">Ship today — free for up to 200 subscribers. No credit card.</p>
      </div>
      <div class="hero-code">
        <div class="code-window">
          <div class="code-window-bar">
            <div class="code-window-dots">
              <span></span><span></span><span></span>
            </div>
            <span class="code-window-title">send-notification.js</span>
          </div>
          <pre class="code-block"><code><span class="code-keyword">const</span> response = <span class="code-keyword">await</span> <span class="code-fn">fetch</span>(<span class="code-string">'https://api.pushengage.com/apiv1/notifications'</span>, {
  <span class="code-prop">method</span>: <span class="code-string">'POST'</span>,
  <span class="code-prop">headers</span>: {
    <span class="code-string">'Api-Key'</span>: process.env.<span class="code-var">PUSHENGAGE_API_KEY</span>,
    <span class="code-string">'Content-Type'</span>: <span class="code-string">'application/json'</span>
  },
  <span class="code-prop">body</span>: <span class="code-var">JSON</span>.<span class="code-fn">stringify</span>({
    <span class="code-prop">notification_title</span>: <span class="code-string">'Your order shipped!'</span>,
    <span class="code-prop">notification_message</span>: <span class="code-string">'Track your delivery in real-time'</span>,
    <span class="code-prop">notification_url</span>: <span class="code-string">'https://shop.com/orders/1234'</span>,
    <span class="code-prop">include_segments</span>: [<span class="code-string">'active-buyers'</span>]
  })
});

<span class="code-comment">// =&gt; { success: true, notification_id: "notif_9kx2..." }</span></code></pre>
        </div>
        <!-- Floating notification mockup -->
        <div class="hero-notification">
          <div class="notif-icon">
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none"><rect width="20" height="20" rx="4" fill="#3b43ff"/><path d="M6 7h8v1.5H6zm0 3h5v1.5H6z" fill="#fff"/></svg>
          </div>
          <div class="notif-content">
            <span class="notif-app">shop.com</span>
            <span class="notif-title">Your order shipped!</span>
            <span class="notif-body">Track your delivery in real-time</span>
          </div>
          <span class="notif-time">now</span>
        </div>
      </div>
    </div>
  </section>

  <!-- ═══════════════════════════════════════════════════════ -->
  <!-- SOCIAL PROOF                                            -->
  <!-- ═══════════════════════════════════════════════════════ -->
  <section class="social-proof" aria-label="Trusted by 25,000+ businesses worldwide">
    <div class="container">
      <p class="social-proof-label" role="heading" aria-level="2">25,000+ teams ship push notifications without building their own infrastructure</p>
      <div class="logo-row">
        <div class="logo-item"><span>Harvard</span></div>
        <div class="logo-item"><span>Jeep</span></div>
        <div class="logo-item"><span>Penn State</span></div>
        <div class="logo-item"><span>Starter Story</span></div>
        <div class="logo-item"><span>JEFIT</span></div>
        <div class="logo-item"><span>TruckersReport</span></div>
      </div>
    </div>
  </section>

  <!-- ═══════════════════════════════════════════════════════ -->
  <!-- MULTI-PLATFORM SDKs                                     -->
  <!-- ═══════════════════════════════════════════════════════ -->
  <section class="sdks" id="sdks" aria-label="Multi-Platform Push Notification SDKs — JavaScript, iOS, Android, React Native, Flutter">
    <div class="container">
      <div class="section-header">
        <span class="section-tag">Ship Everywhere</span>
        <h2 class="section-title">Stop rewriting notification code<br>for every platform.</h2>
        <p class="section-subtitle">Your users are on web, iOS, and Android — and you shouldn't need three different push implementations. One API, native SDKs for every platform. Install in minutes, reach users in seconds.</p>
      </div>

      <div class="sdk-tabs-container">
        <div class="sdk-tabs" role="tablist">
          <button class="sdk-tab active" data-tab="web" role="tab">JavaScript</button>
          <button class="sdk-tab" data-tab="curl" role="tab">cURL</button>
          <button class="sdk-tab" data-tab="swift" role="tab">Swift</button>
          <button class="sdk-tab" data-tab="kotlin" role="tab">Kotlin</button>
          <button class="sdk-tab" data-tab="react-native" role="tab">React Native</button>
          <button class="sdk-tab" data-tab="flutter" role="tab">Flutter</button>
        </div>

        <div class="sdk-panels">
          <!-- JavaScript -->
          <div class="sdk-panel active" data-panel="web">
            <div class="code-window">
              <div class="code-window-bar">
                <div class="code-window-dots"><span></span><span></span><span></span></div>
                <span class="code-window-title">app.js</span>
              </div>
              <pre class="code-block"><code><span class="code-comment">// Initialize the SDK</span>
<span class="code-var">PushEngage</span>.<span class="code-fn">push</span>([<span class="code-string">'init'</span>, { <span class="code-prop">appId</span>: <span class="code-string">'YOUR_APP_ID'</span> }]);

<span class="code-comment">// Subscribe user & add to segment</span>
<span class="code-var">PushEngage</span>.<span class="code-fn">push</span>(<span class="code-keyword">function</span>() {
  <span class="code-var">PushEngage</span>.<span class="code-fn">addSegment</span>([<span class="code-string">'premium-users'</span>, <span class="code-string">'tech-news'</span>]);
});

<span class="code-comment">// Identify subscriber with attributes</span>
<span class="code-var">PushEngage</span>.<span class="code-fn">push</span>(<span class="code-keyword">function</span>() {
  <span class="code-var">PushEngage</span>.<span class="code-fn">identify</span>({
    <span class="code-prop">first_name</span>: <span class="code-string">'Jane'</span>,
    <span class="code-prop">email</span>: <span class="code-string">'jane@company.com'</span>
  });
  <span class="code-var">PushEngage</span>.<span class="code-fn">addAttributes</span>({ <span class="code-prop">plan</span>: <span class="code-string">'enterprise'</span>, <span class="code-prop">role</span>: <span class="code-string">'admin'</span> });
});

<span class="code-comment">// Listen for notification events</span>
<span class="code-var">window</span>.<span class="code-fn">addEventListener</span>(<span class="code-string">'PushEngage.notification.click'</span>, (e) => {
  <span class="code-var">analytics</span>.<span class="code-fn">track</span>(<span class="code-string">'push_clicked'</span>, { <span class="code-prop">title</span>: e.detail.title });
});</code></pre>
            </div>
          </div>

          <!-- cURL -->
          <div class="sdk-panel" data-panel="curl">
            <div class="code-window">
              <div class="code-window-bar">
                <div class="code-window-dots"><span></span><span></span><span></span></div>
                <span class="code-window-title">terminal</span>
              </div>
              <pre class="code-block"><code><span class="code-comment"># Send a push notification</span>
<span class="code-fn">curl</span> -X POST https://api.pushengage.com/apiv1/notifications \\
  -H <span class="code-string">"Api-Key: YOUR_API_KEY"</span> \\
  -H <span class="code-string">"Content-Type: application/json"</span> \\
  -d <span class="code-string">'{
    "notification_title": "Flash Sale!",
    "notification_message": "50% off for the next 2 hours",
    "notification_url": "https://store.com/sale",
    "notification_type": "now",
    "include_segments": ["deal-hunters"],
    "big_image_url": "https://cdn.store.com/sale-banner.jpg"
  }'</span>

<span class="code-comment"># Response</span>
<span class="code-comment"># { "success": true, "data": { "notification_id": 12345 } }</span>

<span class="code-comment"># Create a segment</span>
<span class="code-fn">curl</span> -X POST https://api.pushengage.com/apiv1/segments \\
  -H <span class="code-string">"Api-Key: YOUR_API_KEY"</span> \\
  -d <span class="code-string">"segment_name=vip-customers"</span></code></pre>
            </div>
          </div>

          <!-- Swift -->
          <div class="sdk-panel" data-panel="swift">
            <div class="code-window">
              <div class="code-window-bar">
                <div class="code-window-dots"><span></span><span></span><span></span></div>
                <span class="code-window-title">AppDelegate.swift</span>
              </div>
              <pre class="code-block"><code><span class="code-keyword">import</span> PushEngage

<span class="code-keyword">class</span> <span class="code-var">AppDelegate</span>: <span class="code-var">UIResponder</span>, <span class="code-var">UIApplicationDelegate</span> {
  <span class="code-keyword">func</span> <span class="code-fn">application</span>(_ application: UIApplication,
    didFinishLaunchingWithOptions launchOptions: [UIApplication.LaunchOptionsKey: Any]?) {

    <span class="code-var">PushEngage</span>.<span class="code-fn">swizzleInjection</span>(isEnabled: <span class="code-keyword">true</span>)
    <span class="code-var">PushEngage</span>.<span class="code-fn">setAppID</span>(id: <span class="code-string">"YOUR_APP_PUSH_ID"</span>)
    <span class="code-var">PushEngage</span>.<span class="code-fn">setInitialInfo</span>(for: application, with: launchOptions)

    <span class="code-comment">// Request permission</span>
    <span class="code-var">PushEngage</span>.<span class="code-fn">requestNotificationPermission</span> { granted, error <span class="code-keyword">in</span>
      <span class="code-keyword">if</span> granted {
        <span class="code-comment">// Trigger a welcome campaign</span>
        <span class="code-keyword">let</span> trigger = <span class="code-var">TriggerCampaign</span>(
          campaignName: <span class="code-string">"welcome"</span>,
          eventName: <span class="code-string">"app_install"</span>,
          data: [<span class="code-string">"platform"</span>: <span class="code-string">"ios"</span>]
        )
        <span class="code-var">PushEngage</span>.<span class="code-fn">sendTriggerEvent</span>(triggerCampaign: trigger)
      }
    }
  }
}</code></pre>
            </div>
          </div>

          <!-- Kotlin -->
          <div class="sdk-panel" data-panel="kotlin">
            <div class="code-window">
              <div class="code-window-bar">
                <div class="code-window-dots"><span></span><span></span><span></span></div>
                <span class="code-window-title">MainActivity.kt</span>
              </div>
              <pre class="code-block"><code><span class="code-keyword">import</span> com.pushengage.PushEngage

<span class="code-keyword">class</span> <span class="code-var">MainActivity</span> : <span class="code-var">AppCompatActivity</span>() {
  <span class="code-keyword">override fun</span> <span class="code-fn">onCreate</span>(savedInstanceState: Bundle?) {
    <span class="code-keyword">super</span>.onCreate(savedInstanceState)

    <span class="code-comment">// Request permission (auto-subscribes when granted)</span>
    <span class="code-var">PushEngage</span>.<span class="code-fn">requestNotificationPermission</span>(<span class="code-keyword">this</span>) { isGranted ->
      <span class="code-keyword">if</span> (isGranted) {
        <span class="code-comment">// Send a triggered event</span>
        <span class="code-var">PushEngage</span>.<span class="code-fn">sendTriggerEvent</span>(
          <span class="code-var">TriggerCampaign</span>(
            campaignName = <span class="code-string">"welcome"</span>,
            eventName = <span class="code-string">"app_install"</span>,
            data = mapOf(<span class="code-string">"platform"</span> to <span class="code-string">"android"</span>)
          )
        )
      }
    }

    <span class="code-comment">// Track a goal</span>
    <span class="code-var">PushEngage</span>.<span class="code-fn">sendGoal</span>(
      <span class="code-var">Goal</span>(name = <span class="code-string">"purchase"</span>, count = <span class="code-number">1</span>, value = <span class="code-number">49.99</span>)
    )
  }
}</code></pre>
            </div>
          </div>

          <!-- React Native -->
          <div class="sdk-panel" data-panel="react-native">
            <div class="code-window">
              <div class="code-window-bar">
                <div class="code-window-dots"><span></span><span></span><span></span></div>
                <span class="code-window-title">App.tsx</span>
              </div>
              <pre class="code-block"><code><span class="code-keyword">import</span> PushEngage <span class="code-keyword">from</span> <span class="code-string">'@pushengage/react-native'</span>;

<span class="code-keyword">export default function</span> <span class="code-fn">App</span>() {
  <span class="code-keyword">const</span> <span class="code-fn">initPush</span> = <span class="code-keyword">async</span> () => {
    <span class="code-var">PushEngage</span>.<span class="code-fn">setAppId</span>(<span class="code-string">'YOUR_APP_PUSH_ID'</span>);
    <span class="code-keyword">const</span> granted = <span class="code-keyword">await</span> <span class="code-var">PushEngage</span>.<span class="code-fn">requestNotificationPermission</span>();

    <span class="code-keyword">if</span> (granted) {
      <span class="code-comment">// Fire a triggered campaign</span>
      <span class="code-keyword">await</span> <span class="code-var">PushEngage</span>.<span class="code-fn">sendTriggerEvent</span>({
        <span class="code-prop">campaignName</span>: <span class="code-string">'onboarding'</span>,
        <span class="code-prop">eventName</span>: <span class="code-string">'user_signup'</span>,
        <span class="code-prop">referenceId</span>: <span class="code-string">'user_456'</span>,
        <span class="code-prop">data</span>: { <span class="code-prop">plan</span>: <span class="code-string">'premium'</span> }
      });

      <span class="code-comment">// Track price drop alert</span>
      <span class="code-keyword">await</span> <span class="code-var">PushEngage</span>.<span class="code-fn">addAlert</span>({
        <span class="code-prop">type</span>: <span class="code-string">'priceDrop'</span>,
        <span class="code-prop">productId</span>: <span class="code-string">'prod_789'</span>,
        <span class="code-prop">price</span>: <span class="code-number">99.99</span>,
        <span class="code-prop">alertPrice</span>: <span class="code-number">79.99</span>
      });
    }
  };

  <span class="code-keyword">return</span> &lt;<span class="code-var">Button</span> <span class="code-prop">onPress</span>={initPush} <span class="code-prop">title</span>=<span class="code-string">"Enable Push"</span> /&gt;;
}</code></pre>
            </div>
          </div>

          <!-- Flutter -->
          <div class="sdk-panel" data-panel="flutter">
            <div class="code-window">
              <div class="code-window-bar">
                <div class="code-window-dots"><span></span><span></span><span></span></div>
                <span class="code-window-title">main.dart</span>
              </div>
              <pre class="code-block"><code><span class="code-keyword">import</span> <span class="code-string">'package:pushengage/pushengage.dart'</span>;

<span class="code-keyword">void</span> <span class="code-fn">main</span>() <span class="code-keyword">async</span> {
  <span class="code-fn">WidgetsFlutterBinding</span>.ensureInitialized();

  <span class="code-comment">// Initialize PushEngage</span>
  <span class="code-keyword">await</span> <span class="code-var">PushEngage</span>.<span class="code-fn">setAppId</span>(<span class="code-string">'YOUR_APP_ID'</span>);

  <span class="code-comment">// Request notification permission</span>
  <span class="code-var">PushEngageResult</span>&lt;<span class="code-var">bool</span>&gt; result =
    <span class="code-keyword">await</span> <span class="code-var">PushEngage</span>.<span class="code-fn">requestNotificationPermission</span>();

  <span class="code-keyword">if</span> (result.data == <span class="code-keyword">true</span>) {
    <span class="code-comment">// Track inventory alert</span>
    <span class="code-keyword">await</span> <span class="code-var">PushEngage</span>.<span class="code-fn">addAlert</span>({
      <span class="code-string">'type'</span>: <span class="code-string">'inventory'</span>,
      <span class="code-string">'productId'</span>: <span class="code-string">'prod_123'</span>,
      <span class="code-string">'link'</span>: <span class="code-string">'https://shop.com/product/123'</span>
    });
  }

  <span class="code-fn">runApp</span>(<span class="code-keyword">const</span> <span class="code-fn">MyApp</span>());
}</code></pre>
            </div>
          </div>
        </div>
      </div>

      <!-- Platform badges -->
      <div class="platform-badges">
        <div class="platform-badge">
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none"><circle cx="10" cy="10" r="9" stroke="currentColor" stroke-width="1.5"/><path d="M7 7l6 3-6 3V7z" fill="currentColor"/></svg>
          Web Push
        </div>
        <div class="platform-badge">
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none"><rect x="5" y="2" width="10" height="16" rx="2" stroke="currentColor" stroke-width="1.5"/><circle cx="10" cy="15" r="1" fill="currentColor"/></svg>
          iOS
        </div>
        <div class="platform-badge">
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none"><rect x="5" y="2" width="10" height="16" rx="2" stroke="currentColor" stroke-width="1.5"/><line x1="5" y1="5" x2="15" y2="5" stroke="currentColor" stroke-width="1.5"/></svg>
          Android
        </div>
        <div class="platform-badge">
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none"><circle cx="10" cy="10" r="3" fill="currentColor"/><circle cx="10" cy="10" r="8" stroke="currentColor" stroke-width="1.5" stroke-dasharray="3 3"/></svg>
          React Native
        </div>
        <div class="platform-badge">
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none"><path d="M10 2l3 7h-2v9h-2V9H7l3-7z" fill="currentColor"/></svg>
          Flutter
        </div>
      </div>
    </div>
  </section>

  <!-- ═══════════════════════════════════════════════════════ -->
  <!-- CAMPAIGN AUTOMATION                                     -->
  <!-- ═══════════════════════════════════════════════════════ -->
  <section class="campaigns" id="campaigns" aria-label="Push Notification Campaign Automation — Drip, Triggered, Broadcast">
    <div class="container">
      <div class="section-header">
        <span class="section-tag">Automate Engagement</span>
        <h2 class="section-title">Turn signups into active users<br>— automatically.</h2>
        <p class="section-subtitle">New users forget about you after day one. Drip sequences nudge them back. Cart abandoners get reminded. Price watchers get alerted. Set it up once, and the right message reaches the right user at the right time — no manual sends.</p>
      </div>

      <div class="campaign-grid">
        <!-- Drip Campaign -->
        <div class="campaign-card">
          <div class="campaign-card-header">
            <div class="campaign-icon campaign-icon-drip">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none"><path d="M12 3v18m0 0l-4-4m4 4l4-4M5 8h14" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>
            </div>
            <h3>Drip Autoresponder</h3>
            <p>New users drop off before they see your product's value. Drip sequences deliver the right nudge at the right time — automatically.</p>
          </div>
          <div class="code-window code-window-compact">
            <div class="code-window-bar">
              <div class="code-window-dots"><span></span><span></span><span></span></div>
              <span class="code-window-title">create-drip.json</span>
            </div>
            <pre class="code-block"><code>{
  <span class="code-prop">"campaign_name"</span>: <span class="code-string">"Onboarding Flow"</span>,
  <span class="code-prop">"send_to"</span>: {
    <span class="code-prop">"include_segments"</span>: [<span class="code-string">"new-signups"</span>]
  },
  <span class="code-prop">"notifications"</span>: [
    {
      <span class="code-prop">"schedule_options"</span>: { <span class="code-prop">"type"</span>: <span class="code-string">"rightaway"</span> },
      <span class="code-prop">"title"</span>: <span class="code-string">"Welcome aboard!"</span>,
      <span class="code-prop">"message"</span>: <span class="code-string">"Here's how to get started"</span>,
      <span class="code-prop">"url"</span>: <span class="code-string">"/getting-started"</span>
    },
    {
      <span class="code-prop">"schedule_options"</span>: {
        <span class="code-prop">"type"</span>: <span class="code-string">"after"</span>,
        <span class="code-prop">"value"</span>: <span class="code-number">1</span>,
        <span class="code-prop">"unit"</span>: <span class="code-string">"days"</span>,
        <span class="code-prop">"at"</span>: <span class="code-string">"10:00:00"</span>
      },
      <span class="code-prop">"title"</span>: <span class="code-string">"Pro tip"</span>,
      <span class="code-prop">"message"</span>: <span class="code-string">"Segment users by behavior"</span>,
      <span class="code-prop">"url"</span>: <span class="code-string">"/docs/segments"</span>
    },
    {
      <span class="code-prop">"schedule_options"</span>: {
        <span class="code-prop">"type"</span>: <span class="code-string">"after"</span>,
        <span class="code-prop">"value"</span>: <span class="code-number">3</span>,
        <span class="code-prop">"unit"</span>: <span class="code-string">"days"</span>,
        <span class="code-prop">"at"</span>: <span class="code-string">"16:30:00"</span>
      },
      <span class="code-prop">"title"</span>: <span class="code-string">"Set up triggers"</span>,
      <span class="code-prop">"message"</span>: <span class="code-string">"3x engagement with event-based push"</span>,
      <span class="code-prop">"url"</span>: <span class="code-string">"/docs/triggers"</span>
    }
  ]
}</code></pre>
          </div>
        </div>

        <!-- Triggered Campaigns -->
        <div class="campaign-card">
          <div class="campaign-card-header">
            <div class="campaign-icon campaign-icon-trigger">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none"><path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>
            </div>
            <h3>Triggered Campaigns</h3>
            <p>When a user abandons a cart or a price drops, every minute matters. Triggered campaigns fire instantly on user events — recovering revenue you'd otherwise lose.</p>
          </div>
          <div class="code-window code-window-compact">
            <div class="code-window-bar">
              <div class="code-window-dots"><span></span><span></span><span></span></div>
              <span class="code-window-title">track-event.js</span>
            </div>
            <pre class="code-block"><code><span class="code-comment">// When user adds to cart</span>
<span class="code-var">PushEngage</span>.<span class="code-fn">push</span>(<span class="code-keyword">function</span>() {
  <span class="code-var">PushEngage</span>.<span class="code-fn">sendTriggerEvent</span>({
    <span class="code-prop">campaignName</span>: <span class="code-string">'cart-abandonment'</span>,
    <span class="code-prop">eventName</span>: <span class="code-string">'add-to-cart'</span>,
    <span class="code-prop">referenceId</span>: <span class="code-string">'order_123'</span>,
    <span class="code-prop">data</span>: {
      <span class="code-prop">product_name</span>: <span class="code-string">'Wireless Headphones'</span>,
      <span class="code-prop">product_price</span>: <span class="code-string">'$79.99'</span>,
      <span class="code-prop">product_image</span>: <span class="code-string">'https://cdn/img.jpg'</span>,
      <span class="code-prop">checkout_url</span>: <span class="code-string">'https://shop.com/cart'</span>
    }
  });
});

<span class="code-comment">// Template variables in notification:</span>
<span class="code-comment">// "{{product_name}} is waiting!"</span>
<span class="code-comment">// "Complete your purchase: {{product_price}}"</span></code></pre>
          </div>
        </div>
      </div>

      <!-- Campaign types row -->
      <div class="campaign-types">
        <div class="campaign-type">
          <div class="ct-number">01</div>
          <h4>Broadcasts</h4>
          <p>Need to reach everyone now? Send to all subscribers or target specific segments — immediately or on a schedule.</p>
        </div>
        <div class="campaign-type">
          <div class="ct-number">02</div>
          <h4>Drip Sequences</h4>
          <p>Onboarding shouldn't be manual. Set up multi-step flows that guide new users from signup to activation.</p>
        </div>
        <div class="campaign-type">
          <div class="ct-number">03</div>
          <h4>Event Triggers</h4>
          <p>React to what users do, not when you remember. Fire notifications on real-time events with dynamic content.</p>
        </div>
        <div class="campaign-type">
          <div class="ct-number">04</div>
          <h4>RSS Auto-Push</h4>
          <p>Published a new post? Your subscribers know instantly — no manual campaign needed.</p>
        </div>
      </div>
    </div>
  </section>

  <!-- ═══════════════════════════════════════════════════════ -->
  <!-- JOURNEY BUILDER                                          -->
  <!-- ═══════════════════════════════════════════════════════ -->
  <section class="journeys" id="journeys" aria-label="Journey Builder — Event-Driven Drip Campaigns and E-Commerce Alerts">
    <div class="container">
      <div class="section-header">
        <span class="section-tag">Lifecycle Automation</span>
        <h2 class="section-title">Guide every user from first visit<br>to loyal customer.</h2>
        <p class="section-subtitle">Users don't convert in one touch. Build multi-step journeys that respond to what users do — welcome sequences, cart recovery, re-engagement flows — each message timed to their timezone and personalized with their data.</p>
      </div>

      <!-- Visual Journey Flow -->
      <div class="journey-flow">
        <div class="journey-timeline">
          <div class="journey-step">
            <div class="journey-step-dot journey-step-trigger"></div>
            <div class="journey-step-content">
              <span class="journey-step-label">Trigger</span>
              <h4>User signs up</h4>
              <p>Event fires via SDK or REST API</p>
            </div>
          </div>
          <div class="journey-connector"></div>
          <div class="journey-step">
            <div class="journey-step-dot journey-step-action"></div>
            <div class="journey-step-content">
              <span class="journey-step-label">Immediately</span>
              <h4>Welcome notification</h4>
              <p>"Welcome aboard, {{first_name}}!"</p>
            </div>
          </div>
          <div class="journey-connector"></div>
          <div class="journey-step">
            <div class="journey-step-dot journey-step-wait"></div>
            <div class="journey-step-content">
              <span class="journey-step-label">Wait 1 day</span>
              <h4>Timezone-aware delay</h4>
              <p>Delivers at 10:00 AM in subscriber's timezone</p>
            </div>
          </div>
          <div class="journey-connector"></div>
          <div class="journey-step">
            <div class="journey-step-dot journey-step-action"></div>
            <div class="journey-step-content">
              <span class="journey-step-label">Day 1</span>
              <h4>Pro tip notification</h4>
              <p>"Segment users by behavior for 3x engagement"</p>
            </div>
          </div>
          <div class="journey-connector"></div>
          <div class="journey-step">
            <div class="journey-step-dot journey-step-action"></div>
            <div class="journey-step-content">
              <span class="journey-step-label">Day 3</span>
              <h4>Conversion push</h4>
              <p>"Set up triggers — {{product_name}} is waiting"</p>
            </div>
          </div>
        </div>
      </div>

      <!-- Journey code examples -->
      <div class="journey-grid">
        <div class="journey-card">
          <div class="journey-card-header">
            <div class="campaign-icon campaign-icon-trigger">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none"><path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>
            </div>
            <h3>Event-Driven Triggers</h3>
            <p>A user abandons their cart at midnight. By morning, they get a reminder with the exact product and price. No manual campaign — just events driving the right follow-up, automatically.</p>
          </div>
          <div class="code-window code-window-compact">
            <div class="code-window-bar">
              <div class="code-window-dots"><span></span><span></span><span></span></div>
              <span class="code-window-title">trigger-journey.js</span>
            </div>
            <pre class="code-block"><code><span class="code-comment">// Fire a trigger event via REST API</span>
<span class="code-keyword">await</span> <span class="code-fn">fetch</span>(<span class="code-string">'https://api.pushengage.com/p/v1/events'</span>, {
  <span class="code-prop">method</span>: <span class="code-string">'POST'</span>,
  <span class="code-prop">headers</span>: { <span class="code-string">'X-Pe-App-Id'</span>: APP_ID },
  <span class="code-prop">body</span>: <span class="code-var">JSON</span>.<span class="code-fn">stringify</span>({
    <span class="code-prop">campaign_name</span>: <span class="code-string">'cart-abandonment'</span>,
    <span class="code-prop">event_name</span>: <span class="code-string">'cart_abandoned'</span>,
    <span class="code-prop">device_token_hash</span>: subscriber.hash,
    <span class="code-prop">data</span>: {
      <span class="code-prop">product_name</span>: <span class="code-string">'Wireless Headphones'</span>,
      <span class="code-prop">cart_value</span>: <span class="code-string">'$79.99'</span>,
      <span class="code-prop">checkout_url</span>: <span class="code-string">'https://shop.com/cart'</span>
    }
  })
});
<span class="code-comment">// Journey auto-sends: Step 1 (1hr), Step 2 (24hr), Step 3 (72hr)</span>
<span class="code-comment">// Template: "{{product_name}} is waiting in your cart!"</span></code></pre>
          </div>
        </div>

        <div class="journey-card">
          <div class="journey-card-header">
            <div class="campaign-icon campaign-icon-drip">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none"><path d="M9 5H2v7l4-4m0 0l-4 4h7M15 19h7v-7l-4 4m0 0l4-4h-7" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>
            </div>
            <h3>E-Commerce Alerts</h3>
            <p>Shoppers leave when the price is wrong or the item is gone. When prices drop or stock returns, they hear about it first — without you lifting a finger.</p>
          </div>
          <div class="code-window code-window-compact">
            <div class="code-window-bar">
              <div class="code-window-dots"><span></span><span></span><span></span></div>
              <span class="code-window-title">product-alerts.js</span>
            </div>
            <pre class="code-block"><code><span class="code-comment">// Subscribe user to a price-drop alert</span>
<span class="code-var">PushEngage</span>.<span class="code-fn">addAlert</span>({
  <span class="code-prop">type</span>: <span class="code-string">'priceDrop'</span>,
  <span class="code-prop">productId</span>: <span class="code-string">'SKU-1234'</span>,
  <span class="code-prop">price</span>: <span class="code-number">199.99</span>,
  <span class="code-prop">alertPrice</span>: <span class="code-number">149.99</span>,
  <span class="code-prop">link</span>: <span class="code-string">'https://shop.com/headphones'</span>
});

<span class="code-comment">// Update product data — triggers auto-alerts</span>
<span class="code-keyword">await</span> <span class="code-fn">fetch</span>(<span class="code-string">'https://api.pushengage.com/apiv1/products'</span>, {
  <span class="code-prop">method</span>: <span class="code-string">'POST'</span>,
  <span class="code-prop">headers</span>: { <span class="code-string">'Api-Key'</span>: API_KEY },
  <span class="code-prop">body</span>: <span class="code-var">JSON</span>.<span class="code-fn">stringify</span>({
    <span class="code-prop">products</span>: [{
      <span class="code-prop">product_id</span>: <span class="code-string">'SKU-1234'</span>,
      <span class="code-prop">price</span>: <span class="code-number">149.99</span>,
      <span class="code-prop">availability</span>: <span class="code-string">'in_stock'</span>
    }]
  })
});
<span class="code-comment">// All subscribers watching SKU-1234 get notified!</span></code></pre>
          </div>
        </div>
      </div>

      <!-- Journey features row -->
      <div class="campaign-types">
        <div class="campaign-type">
          <div class="ct-number">
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none"><path d="M10 2v16M2 10h16" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>
          </div>
          <h4>Variable Replacement</h4>
          <p>Every notification feels personal — pull in product names, prices, and user data automatically.</p>
        </div>
        <div class="campaign-type">
          <div class="ct-number">
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none"><circle cx="10" cy="10" r="8" stroke="currentColor" stroke-width="1.5"/><path d="M10 6v4l3 3" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>
          </div>
          <h4>Timezone Scheduling</h4>
          <p>No more 3 AM notifications. Messages arrive when users are actually awake.</p>
        </div>
        <div class="campaign-type">
          <div class="ct-number">
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none"><path d="M3 10h4l2-6 2 12 2-6h4" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>
          </div>
          <h4>Rate Limiting</h4>
          <p>Protect the subscriber experience. Cap daily and weekly sends to avoid notification fatigue.</p>
        </div>
        <div class="campaign-type">
          <div class="ct-number">
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none"><path d="M14 2l-4 8h6l-4 8" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>
          </div>
          <h4>11 Platforms</h4>
          <p>Reach users wherever they are — Chrome, Safari, iOS, Android, and 7 more browsers and platforms.</p>
        </div>
      </div>
    </div>
  </section>

  <!-- ═══════════════════════════════════════════════════════ -->
  <!-- SMART SEGMENTATION                                      -->
  <!-- ═══════════════════════════════════════════════════════ -->
  <section class="segments" id="segments" aria-label="Smart Subscriber Segmentation and Attribute Targeting">
    <div class="container">
      <div class="segments-layout">
        <div class="segments-content">
          <span class="section-tag">Right Message, Right Person</span>
          <h2 class="section-title">Stop blasting everyone.<br>Reach the users who care.</h2>
          <p class="section-subtitle">Irrelevant notifications get ignored — or worse, users unsubscribe. Build dynamic segments based on behavior, attributes, and location so every message feels personal.</p>

          <div class="segment-features">
            <div class="segment-feature">
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none"><path d="M16 5l-8 8-4-4" stroke="#4ade80" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>
              <span>Add users to segments in real-time as they browse</span>
            </div>
            <div class="segment-feature">
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none"><path d="M16 5l-8 8-4-4" stroke="#4ade80" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>
              <span>Know your users — store plan, MRR, role, or any data you track</span>
            </div>
            <div class="segment-feature">
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none"><path d="M16 5l-8 8-4-4" stroke="#4ade80" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>
              <span>Target precisely — filter by value, range, or exact match</span>
            </div>
            <div class="segment-feature">
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none"><path d="M16 5l-8 8-4-4" stroke="#4ade80" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>
              <span>Send location-aware campaigns by country, state, or city</span>
            </div>
            <div class="segment-feature">
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none"><path d="M16 5l-8 8-4-4" stroke="#4ade80" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>
              <span>Run flash sales without cleanup — segments auto-expire</span>
            </div>
            <div class="segment-feature">
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none"><path d="M16 5l-8 8-4-4" stroke="#4ade80" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>
              <span>Recognize users across devices with unified profile IDs</span>
            </div>
          </div>
        </div>
        <div class="segments-code">
          <div class="code-window">
            <div class="code-window-bar">
              <div class="code-window-dots"><span></span><span></span><span></span></div>
              <span class="code-window-title">segmentation.js</span>
            </div>
            <pre class="code-block"><code><span class="code-comment">// Create segments on the fly</span>
<span class="code-var">PushEngage</span>.<span class="code-fn">push</span>(<span class="code-keyword">function</span>() {
  <span class="code-var">PushEngage</span>.<span class="code-fn">addSegment</span>([<span class="code-string">'electronics'</span>, <span class="code-string">'deals'</span>]);
});

<span class="code-comment">// Time-limited segment (auto-removes in 7 days)</span>
<span class="code-var">PushEngage</span>.<span class="code-fn">push</span>(<span class="code-keyword">function</span>() {
  <span class="code-var">PushEngage</span>.<span class="code-fn">addSegmentWithDuration</span>([
    { <span class="code-prop">name</span>: <span class="code-string">'flash-sale'</span>, <span class="code-prop">duration</span>: <span class="code-number">7</span> }
  ]);
});

<span class="code-comment">// Set rich subscriber profile</span>
<span class="code-var">PushEngage</span>.<span class="code-fn">push</span>(<span class="code-keyword">function</span>() {
  <span class="code-var">PushEngage</span>.<span class="code-fn">setProfileId</span>(<span class="code-string">'user@company.com'</span>);
  <span class="code-var">PushEngage</span>.<span class="code-fn">addAttributes</span>({
    <span class="code-prop">plan</span>: <span class="code-string">'enterprise'</span>,
    <span class="code-prop">mrr</span>: <span class="code-number">299</span>,
    <span class="code-prop">role</span>: <span class="code-string">'admin'</span>,
    <span class="code-prop">signup_date</span>: <span class="code-string">'2026-01-15'</span>
  });
});

<span class="code-comment">// Target with attribute filters (REST API)</span>
<span class="code-comment">// POST /apiv1/notifications</span>
{
  <span class="code-prop">"notification_title"</span>: <span class="code-string">"Enterprise Update"</span>,
  <span class="code-prop">"attributes"</span>: [
    [
      { <span class="code-prop">"key"</span>: <span class="code-string">"plan"</span>, <span class="code-prop">"op"</span>: <span class="code-string">"eq"</span>, <span class="code-prop">"value"</span>: <span class="code-string">"enterprise"</span> },
      { <span class="code-prop">"key"</span>: <span class="code-string">"mrr"</span>, <span class="code-prop">"op"</span>: <span class="code-string">"gte"</span>, <span class="code-prop">"value"</span>: <span class="code-number">100</span> }
    ]
  ]
}</code></pre>
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- ═══════════════════════════════════════════════════════ -->
  <!-- MCP SERVER — AI-Powered Push (REAL PRODUCT)             -->
  <!-- ═══════════════════════════════════════════════════════ -->
  <section class="mcp" id="mcp" aria-label="PushEngage MCP Server v2.0 — AI-Powered Push Notifications with 27 Tools">
    <div class="container">
      <div class="section-header">
        <span class="section-tag section-tag-new">New — v2.0</span>
        <h2 class="section-title">Manage push campaigns<br>without leaving <span class="title-gradient-gold">your editor.</span></h2>
        <p class="section-subtitle">Checking analytics, sending a quick notification, building a segment — these shouldn't require switching to a dashboard. With 27 MCP tools, your AI assistant becomes your push notification co-pilot. Works with Claude, Codex, Cursor, Windsurf, Cline, and any MCP client.</p>
      </div>

      <div class="mcp-layout">
        <div class="mcp-code-area">
          <div class="code-window">
            <div class="code-window-bar">
              <div class="code-window-dots"><span></span><span></span><span></span></div>
              <span class="code-window-title">setup &amp; install</span>
            </div>
            <pre class="code-block"><code><span class="code-comment"># Install globally via npm</span>
<span class="code-fn">$</span> npm install -g <span class="code-var">pushengage-mcp-server</span>

<span class="code-comment"># Configure your API keys</span>
<span class="code-fn">$</span> <span class="code-keyword">export</span> PUSHENGAGE_API_KEY=<span class="code-string">"your_web_api_key"</span>
<span class="code-fn">$</span> <span class="code-keyword">export</span> PUSHENGAGE_APP_ID=<span class="code-string">"your_mobile_app_id"</span>

<span class="code-comment"># Add to any MCP config (Claude, Codex, Cursor, etc.)</span>
{
  <span class="code-prop">"mcpServers"</span>: {
    <span class="code-prop">"pushengage"</span>: {
      <span class="code-prop">"command"</span>: <span class="code-string">"npx"</span>,
      <span class="code-prop">"args"</span>: [<span class="code-string">"pushengage-mcp-server"</span>],
      <span class="code-prop">"env"</span>: {
        <span class="code-prop">"PUSHENGAGE_API_KEY"</span>: <span class="code-string">"your_key"</span>,
        <span class="code-prop">"PUSHENGAGE_APP_ID"</span>: <span class="code-string">"your_app_id"</span>
      }
    }
  }
}</code></pre>
          </div>
        </div>

        <div class="mcp-conversation">
          <div class="mcp-chat-header">
            <div class="mcp-chat-dot"></div>
            Any MCP Client + PushEngage
          </div>
          <div class="mcp-messages">
            <div class="mcp-msg mcp-msg-user">
              <span class="mcp-role">You</span>
              How did our push campaigns perform this week? Then send a flash sale notification to our deal-hunters segment.
            </div>
            <div class="mcp-msg mcp-msg-ai">
              <span class="mcp-role">AI Assistant</span>
              Let me pull up the analytics and send that notification.
              <div class="mcp-actions">
                <div class="mcp-action">
                  <span class="mcp-action-icon">&#10003;</span>
                  <code>pushengage_analytics_summary</code> — 12.4K views, 3.1% CTR
                </div>
                <div class="mcp-action">
                  <span class="mcp-action-icon">&#10003;</span>
                  <code>pushengage_list_segments</code> — found "deal-hunters" (8,420 subs)
                </div>
                <div class="mcp-action">
                  <span class="mcp-action-icon">&#10003;</span>
                  <code>pushengage_send_notification</code> — sent to deal-hunters
                </div>
              </div>
              This week: 12.4K views with a 3.1% CTR — up 0.4% from last week. Flash sale notification sent to 8,420 subscribers in the deal-hunters segment.
            </div>
          </div>
        </div>
      </div>

      <div class="mcp-capabilities">
        <div class="mcp-cap">
          <h4>Notifications (4 tools)</h4>
          <p>Send a campaign, check what's scheduled, or draft a new notification — all through conversation.</p>
        </div>
        <div class="mcp-cap">
          <h4>Segments (4 tools)</h4>
          <p>Ask your AI to build a segment, add subscribers, or clean up old audiences. No dashboard needed.</p>
        </div>
        <div class="mcp-cap">
          <h4>Analytics (2 tools)</h4>
          <p>Ask "how did last week's campaign do?" and get views, clicks, and CTR instantly.</p>
        </div>
        <div class="mcp-cap">
          <h4>Mobile Push (13 tools)</h4>
          <p>Register devices, trigger campaigns, track goals, manage product alerts — full mobile control from your IDE.</p>
        </div>
        <div class="mcp-cap">
          <h4>Subscribers (3 tools)</h4>
          <p>Look up any subscriber, enrich their profile, or check engagement trends — just ask.</p>
        </div>
        <div class="mcp-cap">
          <h4>E-Commerce (1 tool)</h4>
          <p>Update prices and inventory — subscribers watching that product get notified automatically.</p>
        </div>
      </div>

      <!-- Compatible platforms -->
      <div class="mcp-platforms">
        <p class="mcp-platforms-label">Works with any MCP-compatible client</p>
        <div class="mcp-platform-badges">
          <div class="mcp-platform-badge">
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none"><circle cx="10" cy="10" r="8" stroke="currentColor" stroke-width="1.5"/><path d="M7 10h6M10 7v6" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>
            Claude Desktop
          </div>
          <div class="mcp-platform-badge">
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none"><polyline points="4 7 10 13 16 7" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>
            Claude Code
          </div>
          <div class="mcp-platform-badge">
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none"><rect x="3" y="3" width="14" height="14" rx="3" stroke="currentColor" stroke-width="1.5"/><path d="M7 10h6" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>
            OpenAI Codex
          </div>
          <div class="mcp-platform-badge">
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none"><path d="M4 16V4h8l4 4v8a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2z" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>
            Cursor
          </div>
          <div class="mcp-platform-badge">
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none"><path d="M3 10c0-4 3.5-7 7-7s7 3 7 7-3.5 7-7 7-7-3-7-7z" stroke="currentColor" stroke-width="1.5"/></svg>
            Windsurf
          </div>
          <div class="mcp-platform-badge">
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none"><path d="M10 3v14M5 8l5-5 5 5M5 12l5 5 5-5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>
            Cline
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- ═══════════════════════════════════════════════════════ -->
  <!-- DEVELOPER EXPERIENCE                                    -->
  <!-- ═══════════════════════════════════════════════════════ -->
  <section class="devex" id="devex" aria-label="Developer Experience — REST API, SDKs, Events, Analytics, and More">
    <div class="container">
      <div class="section-header">
        <span class="section-tag">Built for Your Workflow</span>
        <h2 class="section-title">Integrate in minutes.<br>Not weeks.</h2>
        <p class="section-subtitle">You've got features to ship — not notification infrastructure to build. Simple API key auth, native SDKs that drop into your stack, and real-time events that plug into your existing analytics.</p>
      </div>

      <div class="devex-grid">
        <div class="devex-card">
          <div class="devex-card-icon">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none"><path d="M8 3H5a2 2 0 0 0-2 2v3m18 0V5a2 2 0 0 0-2-2h-3m0 18h3a2 2 0 0 0 2-2v-3M3 16v3a2 2 0 0 0 2 2h3" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>
          </div>
          <h4>REST API</h4>
          <p>One API key, 15+ endpoints. Send your first notification before your coffee gets cold.</p>
        </div>
        <div class="devex-card">
          <div class="devex-card-icon">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none"><polyline points="16 18 22 12 16 6" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/><polyline points="8 6 2 12 8 18" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>
          </div>
          <h4>Client SDKs</h4>
          <p>npm install, pod install, or gradle sync — then you're live on web, iOS, Android, React Native, and Flutter.</p>
        </div>
        <div class="devex-card">
          <div class="devex-card-icon">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="3" stroke="currentColor" stroke-width="1.5"/><path d="M12 2v4m0 12v4M2 12h4m12 0h4M4.93 4.93l2.83 2.83m8.48 8.48l2.83 2.83M4.93 19.07l2.83-2.83m8.48-8.48l2.83-2.83" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>
          </div>
          <h4>Real-Time Events</h4>
          <p>Know the moment a user subscribes, clicks, or dismisses — hook into your analytics pipeline.</p>
        </div>
        <div class="devex-card">
          <div class="devex-card-icon">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none"><path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>
          </div>
          <h4>Attribute Targeting</h4>
          <p>Filter subscribers by any data you track — plan tier, purchase history, engagement score. Send what's relevant.</p>
        </div>
        <div class="devex-card">
          <div class="devex-card-icon">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>
          </div>
          <h4>Multi-Channel</h4>
          <p>Web push, app push, and WhatsApp from one platform. One subscriber profile, every channel.</p>
        </div>
        <div class="devex-card">
          <div class="devex-card-icon">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none"><path d="M18 20V10M12 20V4M6 20v-6" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>
          </div>
          <h4>Analytics API</h4>
          <p>See what's working. Track campaign performance, subscriber growth, and revenue attribution from your own dashboards.</p>
        </div>
        <div class="devex-card">
          <div class="devex-card-icon">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>
          </div>
          <h4>Subscriber Identity</h4>
          <p>Users switch devices. Profile IDs keep their notification history and preferences unified.</p>
        </div>
        <div class="devex-card">
          <div class="devex-card-icon">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none"><rect x="2" y="3" width="20" height="14" rx="2" stroke="currentColor" stroke-width="1.5"/><line x1="8" y1="21" x2="16" y2="21" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/><line x1="12" y1="17" x2="12" y2="21" stroke="currentColor" stroke-width="1.5"/></svg>
          </div>
          <h4>E-Commerce Alerts</h4>
          <p>Price drops and restocks notify interested shoppers automatically. Set it once, sell on autopilot.</p>
        </div>
      </div>
    </div>
  </section>

  <!-- ═══════════════════════════════════════════════════════ -->
  <!-- PRICING                                                 -->
  <!-- ═══════════════════════════════════════════════════════ -->
  <section class="pricing" id="pricing" aria-label="PushEngage Pricing Plans — Free Tier to Enterprise">
    <div class="container">
      <div class="section-header">
        <span class="section-tag">Pricing</span>
        <h2 class="section-title">Start shipping push notifications today.<br>Pay when you grow.</h2>
        <p class="section-subtitle">Test everything with the free tier — 200 subscribers, unlimited notifications, full API access. Upgrade only when your audience outgrows it. No credit card required.</p>
      </div>

      <div class="pricing-grid">
        <!-- Free -->
        <div class="pricing-card">
          <div class="pricing-card-header">
            <h3>Free</h3>
            <div class="pricing-price">
              <span class="pricing-amount">$0</span>
              <span class="pricing-period">forever</span>
            </div>
            <p class="pricing-desc">Ship your first push notification in 30 seconds.</p>
          </div>
          <div class="pricing-features">
            <div class="pricing-feature">
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M13 4.5l-7 7L3 8.5" stroke="#4ade80" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>
              200 subscribers
            </div>
            <div class="pricing-feature">
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M13 4.5l-7 7L3 8.5" stroke="#4ade80" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>
              Unlimited notifications
            </div>
            <div class="pricing-feature">
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M13 4.5l-7 7L3 8.5" stroke="#4ade80" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>
              REST API access
            </div>
            <div class="pricing-feature">
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M13 4.5l-7 7L3 8.5" stroke="#4ade80" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>
              Web Push SDK
            </div>
          </div>
          <a href="#" class="pricing-cta">Get Started Free</a>
        </div>

        <!-- Business -->
        <div class="pricing-card">
          <div class="pricing-card-header">
            <h3>Business</h3>
            <div class="pricing-price">
              <span class="pricing-amount">$8</span>
              <span class="pricing-period">/month</span>
            </div>
            <p class="pricing-desc">For teams ready to automate engagement at scale.</p>
          </div>
          <div class="pricing-features">
            <div class="pricing-feature">
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M13 4.5l-7 7L3 8.5" stroke="#4ade80" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>
              Up to 10K subscribers
            </div>
            <div class="pricing-feature">
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M13 4.5l-7 7L3 8.5" stroke="#4ade80" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>
              Dynamic segmentation
            </div>
            <div class="pricing-feature">
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M13 4.5l-7 7L3 8.5" stroke="#4ade80" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>
              Drip autoresponders
            </div>
            <div class="pricing-feature">
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M13 4.5l-7 7L3 8.5" stroke="#4ade80" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>
              Custom branding
            </div>
          </div>
          <a href="#" class="pricing-cta">Start Trial</a>
        </div>

        <!-- Premium (Popular) -->
        <div class="pricing-card pricing-card-featured">
          <div class="pricing-popular-badge">Most Popular</div>
          <div class="pricing-card-header">
            <h3>Premium</h3>
            <div class="pricing-price">
              <span class="pricing-amount">$15</span>
              <span class="pricing-period">/month</span>
            </div>
            <p class="pricing-desc">For high-traffic products that need every conversion lever.</p>
          </div>
          <div class="pricing-features">
            <div class="pricing-feature">
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M13 4.5l-7 7L3 8.5" stroke="#4ade80" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>
              Up to 50K subscribers
            </div>
            <div class="pricing-feature">
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M13 4.5l-7 7L3 8.5" stroke="#4ade80" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>
              Triggered campaigns
            </div>
            <div class="pricing-feature">
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M13 4.5l-7 7L3 8.5" stroke="#4ade80" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>
              A/B testing
            </div>
            <div class="pricing-feature">
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M13 4.5l-7 7L3 8.5" stroke="#4ade80" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>
              Goal tracking & analytics
            </div>
            <div class="pricing-feature">
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M13 4.5l-7 7L3 8.5" stroke="#4ade80" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>
              App Push SDKs
            </div>
          </div>
          <a href="#" class="pricing-cta pricing-cta-featured">Start Trial</a>
        </div>

        <!-- Growth -->
        <div class="pricing-card">
          <div class="pricing-card-header">
            <h3>Growth</h3>
            <div class="pricing-price">
              <span class="pricing-amount">$24</span>
              <span class="pricing-period">/month</span>
            </div>
            <p class="pricing-desc">For large-scale operations that can't afford downtime.</p>
          </div>
          <div class="pricing-features">
            <div class="pricing-feature">
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M13 4.5l-7 7L3 8.5" stroke="#4ade80" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>
              Up to 250K subscribers
            </div>
            <div class="pricing-feature">
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M13 4.5l-7 7L3 8.5" stroke="#4ade80" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>
              Everything in Premium
            </div>
            <div class="pricing-feature">
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M13 4.5l-7 7L3 8.5" stroke="#4ade80" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>
              Priority support
            </div>
            <div class="pricing-feature">
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M13 4.5l-7 7L3 8.5" stroke="#4ade80" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>
              Custom integrations
            </div>
          </div>
          <a href="#" class="pricing-cta">Contact Sales</a>
        </div>
      </div>
    </div>
  </section>

  <!-- ═══════════════════════════════════════════════════════ -->
  <!-- FINAL CTA                                               -->
  <!-- ═══════════════════════════════════════════════════════ -->
  <section class="final-cta" aria-label="Get Started with PushEngage Push Notification API">
    <div class="container">
      <div class="cta-card">
        <div class="cta-glow"></div>
        <h2 class="cta-title">Your users are leaving.<br>Bring them back in <span class="title-gradient-gold">30 seconds.</span></h2>
        <p class="cta-subtitle">Get your API key, install the SDK, send your first push — and start turning silent users into active ones. All in under a minute.</p>

        <div class="cta-terminal">
          <div class="code-window">
            <div class="code-window-bar">
              <div class="code-window-dots"><span></span><span></span><span></span></div>
              <span class="code-window-title">terminal</span>
            </div>
            <pre class="code-block terminal-block"><code><span class="code-comment"># 1. Sign up at pushengage.com/developers</span>
<span class="code-fn">$</span> <span class="code-var">export</span> PUSHENGAGE_API_KEY=<span class="code-string">"pe_live_xxxxxxxxxx"</span>

<span class="code-comment"># 2. Send your first notification</span>
<span class="code-fn">$</span> curl -X POST https://api.pushengage.com/apiv1/notifications \\
    -H <span class="code-string">"Api-Key: $PUSHENGAGE_API_KEY"</span> \\
    -d <span class="code-string">'{"notification_title":"Hello World!","notification_message":"Your first push notification","notification_url":"https://yoursite.com"}'</span>

<span class="code-success">&#10003; Notification sent to 1,247 subscribers</span></code></pre>
          </div>
        </div>

        <div class="cta-buttons">
          <a href="#" class="btn-primary btn-lg">
            Get Your API Key
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M3 8h10m0 0L9 4m4 4L9 12" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>
          </a>
          <a href="#" class="btn-outline btn-lg">Read the Docs</a>
        </div>
      </div>
    </div>
  </section>`;
  shadow.appendChild(wrapper);

  // Initialize interactions
  var PE_SHADOW_ROOT = shadow;
  
  (function(root) {

    /* ---- SDK Tab Switching ---- */
    var sdkTabs = root.querySelectorAll('.sdk-tab');
    var sdkPanels = root.querySelectorAll('.sdk-panel');

    sdkTabs.forEach(function(tab) {
      tab.addEventListener('click', function() {
        var target = tab.dataset.tab;
        sdkTabs.forEach(function(t) { t.classList.remove('active'); });
        sdkPanels.forEach(function(p) { p.classList.remove('active'); });
        tab.classList.add('active');
        root.querySelector('.sdk-panel[data-panel="' + target + '"]').classList.add('active');
      });
    });

    /* ---- Copy-to-Clipboard Buttons ---- */
    function createCopyIcon() {
      var svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
      svg.setAttribute('viewBox', '0 0 24 24');
      svg.setAttribute('fill', 'none');
      svg.setAttribute('stroke', 'currentColor');
      svg.setAttribute('stroke-width', '2');
      svg.setAttribute('stroke-linecap', 'round');
      svg.setAttribute('stroke-linejoin', 'round');
      var rect = document.createElementNS('http://www.w3.org/2000/svg', 'rect');
      rect.setAttribute('x', '9'); rect.setAttribute('y', '9');
      rect.setAttribute('width', '13'); rect.setAttribute('height', '13');
      rect.setAttribute('rx', '2');
      var path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
      path.setAttribute('d', 'M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1');
      svg.appendChild(rect); svg.appendChild(path);
      return svg;
    }
    function createCheckIcon() {
      var svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
      svg.setAttribute('viewBox', '0 0 24 24');
      svg.setAttribute('fill', 'none');
      svg.setAttribute('stroke', 'currentColor');
      svg.setAttribute('stroke-width', '2');
      svg.setAttribute('stroke-linecap', 'round');
      svg.setAttribute('stroke-linejoin', 'round');
      var poly = document.createElementNS('http://www.w3.org/2000/svg', 'polyline');
      poly.setAttribute('points', '20 6 9 17 4 12');
      svg.appendChild(poly);
      return svg;
    }
    function resetCopyBtn(btn) {
      btn.classList.remove('copied');
      while (btn.firstChild) btn.removeChild(btn.firstChild);
      btn.appendChild(createCopyIcon());
      var label = document.createElement('span');
      label.textContent = 'Copy';
      btn.appendChild(label);
    }
    function showCopied(btn) {
      btn.classList.add('copied');
      while (btn.firstChild) btn.removeChild(btn.firstChild);
      btn.appendChild(createCheckIcon());
      var label = document.createElement('span');
      label.textContent = 'Copied!';
      btn.appendChild(label);
      setTimeout(function() { resetCopyBtn(btn); }, 2000);
    }

    root.querySelectorAll('.code-window-bar').forEach(function(bar) {
      var btn = document.createElement('button');
      btn.className = 'code-copy-btn';
      btn.setAttribute('aria-label', 'Copy code to clipboard');
      btn.appendChild(createCopyIcon());
      var label = document.createElement('span');
      label.textContent = 'Copy';
      btn.appendChild(label);
      bar.appendChild(btn);

      btn.addEventListener('click', function() {
        var codeWindow = bar.closest('.code-window') || bar.closest('.code-window-compact');
        if (!codeWindow) return;
        var codeEl = codeWindow.querySelector('code') || codeWindow.querySelector('.code-block');
        if (!codeEl) return;
        var text = codeEl.textContent;
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(text).then(function() { showCopied(btn); }).catch(function() { showCopied(btn); });
        } else {
          var ta = document.createElement('textarea');
          ta.value = text;
          ta.style.position = 'fixed';
          ta.style.opacity = '0';
          document.body.appendChild(ta);
          ta.select();
          document.execCommand('copy');
          document.body.removeChild(ta);
          showCopied(btn);
        }
      });
    });

    /* ---- Scroll Animations (IntersectionObserver) ---- */
    var animSections = [
      '.section-header', '.sdk-tabs-container', '.platform-badges',
      '.campaign-card', '.campaign-types', '.journey-flow', '.journey-card',
      '.segments-content', '.segments-code', '.mcp-code-area',
      '.mcp-conversation', '.mcp-capabilities', '.devex-card',
      '.pricing-card', '.cta-card'
    ];

    animSections.forEach(function(selector) {
      root.querySelectorAll(selector).forEach(function(el, i) {
        el.setAttribute('data-animate', '');
        el.setAttribute('data-animate-delay', String(Math.min(i + 1, 7)));
      });
    });

    var allAnimated = root.querySelectorAll('[data-animate]');
    var scrollObserver = new IntersectionObserver(function(entries) {
      entries.forEach(function(entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          scrollObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

    allAnimated.forEach(function(el) { scrollObserver.observe(el); });

    /* ---- Smooth anchor scrolling ---- */
    root.querySelectorAll('a[href^="#"]').forEach(function(link) {
      link.addEventListener('click', function(e) {
        var targetId = link.getAttribute('href');
        if (targetId === '#') return;
        var target = root.querySelector(targetId);
        if (target) {
          e.preventDefault();
          var top = target.getBoundingClientRect().top + window.scrollY - 20;
          window.scrollTo({ top: top, behavior: 'smooth' });
        }
      });
    });

    /* ---- Terminal cursor blink ---- */
    var terminalBlock = root.querySelector('.terminal-block code');
    if (terminalBlock) {
      var cursor = document.createElement('span');
      cursor.className = 'terminal-cursor';
      cursor.style.cssText =
        'display:inline-block;width:8px;height:16px;background:var(--pe-blue);' +
        'margin-left:4px;animation:blink 1s step-end infinite;vertical-align:text-bottom;';
      terminalBlock.appendChild(cursor);
    }

  })(shadow);


})();
