// ─────────────────────────────────────────────────────────────
// BottomNav — fixed glass-pill navigation bar
//
// Layer 1: CSS-gradient glass shell (no SVG filter).
//   • Fixed, horizontally centred, pill shape.
//   • backdrop-filter: blur + saturate for frosted glass.
//   • ::before pseudo-element adds a top-left radial light source
//     highlight (mix-blend-mode: overlay) — the detail that makes
//     this read as glass rather than a flat tinted rectangle.
//
// Layer 2: Three tabs (/, /results, /about) + sliding indicator.
//   • motion.div with layoutId="nav-indicator" slides between tabs.
//   • Spring: stiffness 420, damping 34, mass 0.9 — fast settle,
//     very little overshoot — matching iOS tab-bar feel.
//   • Active/inactive colour handled by a CSS class swap only
//     (transition: color 200ms ease), not a layoutId animation.
//   • Each tab has ≥ 44×44 px touch target (iOS HIG).
//   • -webkit-tap-highlight-color: transparent scoped here so the
//     frosted glass effect isn't broken by the WebView tap flash.
//
// SVG icons are hand-drawn inline, matching the stroke style used
// in HomeView.tsx's CTA arrow (strokeWidth 1.5, round caps/joins).
// ─────────────────────────────────────────────────────────────

import { useLocation, NavLink } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import styles from './BottomNav.module.css'

// ── Inline SVG icons ────────────────────────────────────────
// All drawn on a 20×20 viewBox, stroke="currentColor",
// strokeWidth="1.5", strokeLinecap="round", strokeLinejoin="round".
// No icon library — keeps visual weight consistent with the CTA arrow.

function HomeIcon() {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 20 20"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M2.5 8.5L10 2L17.5 8.5V17.5H13V12.5H7V17.5H2.5V8.5Z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

function ResultsIcon() {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 20 20"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      {/* Vertical bar chart — three bars at increasing heights */}
      <rect x="2.5" y="11" width="3.5" height="6.5" rx="1" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
      <rect x="8.25" y="6.5" width="3.5" height="11" rx="1" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
      <rect x="14" y="2.5" width="3.5" height="15" rx="1" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
    </svg>
  )
}

function AboutIcon() {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 20 20"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      {/* Circle with an 'i' inside */}
      <circle cx="10" cy="10" r="7.5" stroke="currentColor" strokeWidth="1.5" />
      <line x1="10" y1="9" x2="10" y2="14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      <circle cx="10" cy="6.5" r="0.75" fill="currentColor" />
    </svg>
  )
}

// ── Tab definitions ─────────────────────────────────────────

const TABS = [
  { to: '/',        label: 'Home',    Icon: HomeIcon,    id: 'nav-tab-home'    },
  { to: '/results', label: 'Results', Icon: ResultsIcon, id: 'nav-tab-results' },
  { to: '/about',   label: 'About',   Icon: AboutIcon,   id: 'nav-tab-about'   },
] as const

// ── Indicator spring ────────────────────────────────────────

const indicatorSpring = {
  type: 'spring' as const,
  stiffness: 420,
  damping: 34,
  mass: 0.9,
}

// ── Component ───────────────────────────────────────────────

export default function BottomNav() {
  const location = useLocation()

  // Resolve which tab (if any) is active. Exact match for '/' so
  // that nested routes under '/results' don't activate Home.
  const activeTab = TABS.find((tab) =>
    tab.to === '/'
      ? location.pathname === '/'
      : location.pathname.startsWith(tab.to)
  )

  return (
    <nav className={styles.shell} aria-label="Main navigation">
      {TABS.map(({ to, label, Icon, id }) => {
        const isActive = activeTab?.to === to
        return (
          <NavLink
            key={to}
            to={to}
            id={id}
            end={to === '/'}
            className={styles.tab}
            aria-current={isActive ? 'page' : undefined}
            aria-label={label}
          >
            {/* Sliding indicator sits behind icon+label */}
            <AnimatePresence>
              {isActive && (
                <motion.span
                  className={styles.indicator}
                  layoutId="nav-indicator"
                  transition={indicatorSpring}
                  // Prevent the indicator from briefly appearing on top
                  // of other tabs during the layout animation.
                  aria-hidden="true"
                />
              )}
            </AnimatePresence>

            {/* Icon and label — z-index above the indicator */}
            <span className={`${styles.content} ${isActive ? styles.contentActive : ''}`}>
              <Icon />
              <span className={styles.label}>{label}</span>
            </span>
          </NavLink>
        )
      })}
    </nav>
  )
}
