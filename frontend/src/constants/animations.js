/* ─────────────────────────────────────────────────────────
   All animation/transition CSS — scoped with pl- prefix
   so nothing clashes with your existing Tailwind classes
───────────────────────────────────────────────────────── */
export const ANIM_STYLES = `
  /* ── Root Variables (central control) ── */
  :root {
    --pl-primary: #2d6a40;
    --pl-primary-dark: #1b3d2a;
    --pl-primary-light: #4fa85a;
    --pl-bg: #f5f0e8;

    --pl-ease-smooth: cubic-bezier(0.34,1.56,0.64,1);
    --pl-ease-default: ease;

    --pl-shadow-soft: 0 14px 32px rgba(45,106,64,0.11);
    --pl-shadow-mid: 0 18px 36px rgba(45,106,64,0.14);
    --pl-shadow-strong: 0 28px 56px rgba(0,0,0,0.12);
  }

  /* ── Keyframes (GPU optimized) ── */
  @keyframes pl-float {
    0%, 100% { transform: translate3d(0,0,0) rotate(0); }
    33%      { transform: translate3d(0,-18px,0) rotate(1deg); }
    66%      { transform: translate3d(0,-9px,0) rotate(-0.8deg); }
  }

  @keyframes pl-fade-in {
    from { opacity: 0; transform: translate3d(0,20px,0); }
    to   { opacity: 1; transform: translate3d(0,0,0); }
  }

  @keyframes pl-shimmer {
    0%   { background-position: -200% center; }
    100% { background-position: 200% center; }
  }

  @keyframes pl-particle {
    0%   { transform: translate3d(0,100vh,0) scale(0.5); opacity: 0; }
    10%  { opacity: 0.45; }
    90%  { opacity: 0.35; }
    100% { transform: translate3d(0,-80px,0) scale(1.2); opacity: 0; }
  }

  @keyframes pl-pulse-ring {
    0%   { transform: translate(-50%, -50%) scale(0.85); opacity: 0.5; }
    100% { transform: translate(-50%, -50%) scale(2); opacity: 0; }
  }

  /* ── Hero text stagger ── */
  .pl-h1, .pl-h2, .pl-h3, .pl-h4, .pl-h5 {
    animation: pl-fade-in 0.65s both;
  }
  .pl-h1 { animation-delay: 0.05s; }
  .pl-h2 { animation-delay: 0.20s; }
  .pl-h3 { animation-delay: 0.35s; }
  .pl-h4 { animation-delay: 0.50s; }
  .pl-h5 { animation-delay: 0.65s; }

  /* ── Floating hero image ── */
  .pl-float {
    animation: pl-float 7s ease-in-out infinite;
    will-change: transform;
  }

  /* ── Shimmer CTA buttons ── */
  .pl-btn-primary {
    background: linear-gradient(
      90deg,
      var(--pl-primary-dark) 0%,
      var(--pl-primary) 35%,
      var(--pl-primary-light) 50%,
      var(--pl-primary) 65%,
      var(--pl-primary-dark) 100%
    ) !important;

    background-size: 200% auto !important;
    animation: pl-shimmer 2.8s linear infinite !important;
    color: var(--pl-bg) !important;

    will-change: background-position;
  }

  /* ── Scroll reveal ── */
  .pl-reveal-ready {
    opacity: 0;
    transform: translate3d(0,32px,0);
    transition: opacity 0.7s var(--pl-ease-default),
                transform 0.7s var(--pl-ease-default);
    will-change: opacity, transform;
  }

  .pl-reveal-ready.pl-visible {
    opacity: 1;
    transform: translate3d(0,0,0);
  }

  /* ── Shared hover base (DRY) ── */
  .pl-hover-lift {
    transition: transform 0.4s var(--pl-ease-smooth),
                box-shadow 0.4s var(--pl-ease-default);
    will-change: transform;
  }

  .pl-hover-lift:hover {
    transform: translate3d(0,-10px,0) scale(1.02);
  }

  /* ── Specific cards ── */
  .pl-card-3d:hover {
    box-shadow: var(--pl-shadow-strong), 0 0 36px rgba(45,106,64,0.10);
  }

  .pl-product-card:hover {
    transform: translate3d(0,-14px,0) scale(1.03);
    box-shadow: 0 24px 48px rgba(45,106,64,0.16);
  }

  .pl-step-card:hover {
    box-shadow: var(--pl-shadow-mid);
  }

  .pl-feature-card:hover {
    box-shadow: var(--pl-shadow-soft);
  }

  .pl-edge-card:hover {
    box-shadow: var(--pl-shadow-soft);
  }

  /* ── Nav underline ── */
  .pl-nav-link {
    position: relative;
  }

  .pl-nav-link::after {
    content: '';
    position: absolute;
    bottom: -4px;
    left: 0;
    width: 0;
    height: 2px;
    background: var(--pl-primary);
    transition: width 0.28s ease;
  }

  .pl-nav-link:hover::after {
    width: 100%;
  }

  /* ── Particles ── */
  .pl-particle {
    position: fixed;
    border-radius: 50%;
    pointer-events: none;
    z-index: 0;
    animation: pl-particle linear infinite;
    will-change: transform, opacity;
  }

  /* ── Input focus ── */
  .pl-input:focus {
    border-color: var(--pl-primary) !important;
    box-shadow: 0 0 0 3px rgba(45,106,64,0.14) !important;
    outline: none !important;
  }

  /* ── Pulse ring ── */
  .pl-pulse-ring {
    position: absolute;
    top: 50%;
    left: 50%;
    width: 260px;
    height: 260px;
    border-radius: 50%;
    background: rgba(45,106,64,0.07);
    animation: pl-pulse-ring 2.6s ease-out infinite;
    pointer-events: none;
  }

  /* ── Scrollbar ── */
  ::-webkit-scrollbar { width: 5px; }
  ::-webkit-scrollbar-track { background: var(--pl-bg); }
  ::-webkit-scrollbar-thumb {
    background: var(--pl-primary);
    border-radius: 3px;
  }

  /* ── Reduced motion (ACCESSIBILITY) ── */
  @media (prefers-reduced-motion: reduce) {
    * {
      animation: none !important;
      transition: none !important;
    }
  }
`;
