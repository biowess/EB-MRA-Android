// ─────────────────────────────────────────────────────────────
// AboutView — about page + absorbed site-footer content
//
// Sections:
//   1. Purpose
//   2. The Eight Domains
//   3. Authorship
//   4. Navigate (card links → /documentation, /faq)
//   5. Link columns (Methodology Paper, GitHub, Issues, License, Privacy)
//   6. Disclaimer band
//   7. Bottom bar (tagline + version)
// ─────────────────────────────────────────────────────────────

import { Link } from 'react-router-dom'
import PageShell from '../components/layout/PageShell'

// ── External-link icon ────────────────────────────────────────
function ExternalIcon() {
  return (
    <svg
      width="11"
      height="11"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      style={{ flexShrink: 0, opacity: 0.6 }}
    >
      <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
      <polyline points="15 3 21 3 21 9" />
      <line x1="10" y1="14" x2="21" y2="3" />
    </svg>
  )
}

// ── Shared inline-style constants ─────────────────────────────
const sectionGap = { marginTop: 'var(--space-10)' } as const
const dividerStyle: React.CSSProperties = {
  border: 'none',
  borderTop: '1px solid var(--color-border-light)',
  margin: 'var(--space-10) 0 0',
}

export default function AboutView() {
  return (
    <PageShell label="About" title="About EB-MRA">

      {/* ── 1. Purpose ──────────────────────────────────────── */}
      <section aria-labelledby="about-purpose-heading">
        <h2 id="about-purpose-heading">Purpose</h2>
        <p>
          The Evidence-Based Medical Readiness Assessment (EB-MRA) is an
          open-source self-reflection instrument designed for medical students,
          residents, and clinicians. It is not a diagnostic test, an admissions
          criterion, or a performance evaluation — it is a mirror.
        </p>
        <p>
          The goal is to help practitioners understand their current dispositions
          across eight evidence-based medicine readiness domains and to identify
          areas for deliberate growth.
        </p>
      </section>

      {/* ── 2. The Eight Domains ────────────────────────────── */}
      <section aria-labelledby="about-domains-heading" style={sectionGap}>
        <h2 id="about-domains-heading">The Eight Domains</h2>
        <ol style={{ paddingLeft: 'var(--space-6)', lineHeight: 'var(--leading-relaxed)' }}>
          <li><strong>Systems &amp; Analytical Reasoning (SAR)</strong></li>
          <li><strong>Evidence Literacy &amp; Critical Appraisal (ELCA)</strong></li>
          <li><strong>Intellectual Humility &amp; Openness to Revision (IHOR)</strong></li>
          <li><strong>Ambiguity Tolerance (AMB)</strong></li>
          <li><strong>Empathic Communication &amp; Patient-Centred Care (ECPC)</strong></li>
          <li><strong>Ethics &amp; Reflective Practice (ERP)</strong></li>
          <li><strong>Conscientiousness &amp; Self-Regulation (CSR)</strong></li>
          <li><strong>Resilience &amp; Stress Tolerance (RST)</strong></li>
        </ol>
      </section>

      {/* ── 3. Authorship ───────────────────────────────────── */}
      <section aria-labelledby="about-author-heading" style={sectionGap}>
        <h2 id="about-author-heading">Authorship</h2>
        <p>
          Developed by Mohammed W. Hammami. This tool is open-source and
          freely available for educational use.
        </p>
      </section>

      <hr style={dividerStyle} />

      {/* ── 4. Navigate ─────────────────────────────────────── */}
      <section aria-labelledby="about-navigate-heading" style={sectionGap}>
        <h2 id="about-navigate-heading" style={{
          fontSize: 'var(--text-xs)',
          fontWeight: 600,
          letterSpacing: 'var(--tracking-widest)',
          textTransform: 'uppercase',
          color: 'var(--color-ink-faint)',
          marginBottom: 'var(--space-4)',
        }}>
          Explore
        </h2>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
          gap: 'var(--space-4)',
        }}>
          {/* Documentation card */}
          <Link
            to="/documentation"
            id="about-nav-documentation"
            aria-label="Read the full Documentation"
            style={{
              display: 'flex',
              flexDirection: 'column',
              gap: 'var(--space-2)',
              padding: 'var(--space-5) var(--space-6)',
              border: '1.5px solid var(--color-border)',
              borderRadius: 'var(--radius-md)',
              backgroundColor: 'var(--color-surface-alt)',
              textDecoration: 'none',
              color: 'inherit',
              transition: 'border-color 200ms, background-color 200ms',
            }}
            onMouseEnter={e => {
              const el = e.currentTarget as HTMLElement
              el.style.borderColor = 'var(--color-accent)'
              el.style.backgroundColor = 'var(--color-surface)'
            }}
            onMouseLeave={e => {
              const el = e.currentTarget as HTMLElement
              el.style.borderColor = 'var(--color-border)'
              el.style.backgroundColor = 'var(--color-surface-alt)'
            }}
          >
            <span style={{
              fontFamily: 'var(--font-body)',
              fontSize: 'var(--text-sm)',
              fontWeight: 600,
              color: 'var(--color-ink)',
            }}>
              Documentation
            </span>
            <span style={{
              fontFamily: 'var(--font-body)',
              fontSize: 'var(--text-xs)',
              color: 'var(--color-ink-muted)',
              lineHeight: 'var(--leading-relaxed)',
            }}>
              Methodology, scoring architecture, domain definitions, and technical reference.
            </span>
          </Link>

          {/* FAQ card */}
          <Link
            to="/faq"
            id="about-nav-faq"
            aria-label="Browse Frequently Asked Questions"
            style={{
              display: 'flex',
              flexDirection: 'column',
              gap: 'var(--space-2)',
              padding: 'var(--space-5) var(--space-6)',
              border: '1.5px solid var(--color-border)',
              borderRadius: 'var(--radius-md)',
              backgroundColor: 'var(--color-surface-alt)',
              textDecoration: 'none',
              color: 'inherit',
              transition: 'border-color 200ms, background-color 200ms',
            }}
            onMouseEnter={e => {
              const el = e.currentTarget as HTMLElement
              el.style.borderColor = 'var(--color-accent)'
              el.style.backgroundColor = 'var(--color-surface)'
            }}
            onMouseLeave={e => {
              const el = e.currentTarget as HTMLElement
              el.style.borderColor = 'var(--color-border)'
              el.style.backgroundColor = 'var(--color-surface-alt)'
            }}
          >
            <span style={{
              fontFamily: 'var(--font-body)',
              fontSize: 'var(--text-sm)',
              fontWeight: 600,
              color: 'var(--color-ink)',
            }}>
              FAQ
            </span>
            <span style={{
              fontFamily: 'var(--font-body)',
              fontSize: 'var(--text-xs)',
              color: 'var(--color-ink-muted)',
              lineHeight: 'var(--leading-relaxed)',
            }}>
              Common questions about the assessment, scoring, privacy, and browser support.
            </span>
          </Link>
        </div>
      </section>

      <hr style={dividerStyle} />

      {/* ── 5. Links (tiered list) ───────────────────────────── */}
      <section
        aria-labelledby="about-links-heading"
        style={{ ...sectionGap, paddingBottom: 'var(--space-8)' }}
      >
        <h2
          id="about-links-heading"
          style={{
            fontSize: 'var(--text-xs)',
            fontWeight: 600,
            letterSpacing: 'var(--tracking-widest)',
            textTransform: 'uppercase',
            color: 'var(--color-ink-faint)',
            marginBottom: 'var(--space-5)',
          }}
        >
          Resources &amp; Legal
        </h2>

        <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: 'var(--space-6)' }}>

          {/* Product group */}
          <li>
            <span style={{
              display: 'block',
              fontFamily: 'var(--font-body)',
              fontSize: 'var(--text-xs)',
              fontWeight: 600,
              letterSpacing: 'var(--tracking-widest)',
              textTransform: 'uppercase',
              color: 'var(--color-ink-faint)',
              marginBottom: 'var(--space-3)',
            }}>
              Product
            </span>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: 'var(--space-3)', paddingLeft: 'var(--space-4)' }}>
              <li>
                <a
                  href="https://www.researchgate.net/publication/409965326_The_Evidence-Based_Medicine_Readiness_Assessment_EB-MRA_Development_Scoring_Architecture_and_a_Roadmap_for_Empirical_Validation_of_a_Self-Report_Instrument_for_Premedical_and_Early_Medical_Trainees"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ fontFamily: 'var(--font-body)', fontSize: 'var(--text-sm)', color: 'var(--color-ink-muted)', textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: 'var(--space-1)' }}
                >
                  Methodology Paper <ExternalIcon />
                </a>
              </li>
              <li>
                <Link to="/documentation" style={{ fontFamily: 'var(--font-body)', fontSize: 'var(--text-sm)', color: 'var(--color-ink-muted)', textDecoration: 'none' }}>
                  Documentation
                </Link>
              </li>
              <li>
                <Link to="/faq" style={{ fontFamily: 'var(--font-body)', fontSize: 'var(--text-sm)', color: 'var(--color-ink-muted)', textDecoration: 'none' }}>
                  FAQ
                </Link>
              </li>
            </ul>
          </li>

          {/* Resources group */}
          <li>
            <span style={{
              display: 'block',
              fontFamily: 'var(--font-body)',
              fontSize: 'var(--text-xs)',
              fontWeight: 600,
              letterSpacing: 'var(--tracking-widest)',
              textTransform: 'uppercase',
              color: 'var(--color-ink-faint)',
              marginBottom: 'var(--space-3)',
            }}>
              Resources
            </span>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: 'var(--space-3)', paddingLeft: 'var(--space-4)' }}>
              <li>
                <a
                  href="https://github.com/biowess/EB-MRA"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ fontFamily: 'var(--font-body)', fontSize: 'var(--text-sm)', color: 'var(--color-ink-muted)', textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: 'var(--space-1)' }}
                >
                  GitHub Repository <ExternalIcon />
                </a>
              </li>
              <li>
                <a
                  href="https://github.com/biowess/EB-MRA/issues"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ fontFamily: 'var(--font-body)', fontSize: 'var(--text-sm)', color: 'var(--color-ink-muted)', textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: 'var(--space-1)' }}
                >
                  Issues <ExternalIcon />
                </a>
              </li>
            </ul>
          </li>

          {/* Legal group */}
          <li>
            <span style={{
              display: 'block',
              fontFamily: 'var(--font-body)',
              fontSize: 'var(--text-xs)',
              fontWeight: 600,
              letterSpacing: 'var(--tracking-widest)',
              textTransform: 'uppercase',
              color: 'var(--color-ink-faint)',
              marginBottom: 'var(--space-3)',
            }}>
              Legal
            </span>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: 'var(--space-3)', paddingLeft: 'var(--space-4)' }}>
              <li>
                <Link to="/license" style={{ fontFamily: 'var(--font-body)', fontSize: 'var(--text-sm)', color: 'var(--color-ink-muted)', textDecoration: 'none' }}>
                  License
                </Link>
              </li>
              <li>
                <Link to="/privacy" style={{ fontFamily: 'var(--font-body)', fontSize: 'var(--text-sm)', color: 'var(--color-ink-muted)', textDecoration: 'none' }}>
                  Privacy Policy
                </Link>
              </li>

            </ul>
          </li>

        </ul>
      </section>

      <hr style={{ border: 'none', borderTop: '1px solid var(--color-border-light)', margin: 0 }} />

      {/* ── 6. Disclaimer band ──────────────────────────────── */}
      <div
        role="note"
        style={{
          backgroundColor: 'var(--color-surface)',
          borderTop: '1px solid var(--color-border-light)',
          borderBottom: '1px solid var(--color-border-light)',
          padding: 'var(--space-5) 0',
          margin: '0 calc(var(--spacing-page-x) * -1)',
          paddingInline: 'var(--spacing-page-x)',
        }}
      >
        <p style={{
          fontFamily: 'var(--font-body)',
          fontSize: 'var(--text-xs)',
          color: 'var(--color-ink-muted)',
          lineHeight: 'var(--leading-relaxed)',
          textAlign: 'center',
          maxWidth: '72ch',
          margin: '0 auto',
        }}>
          <strong style={{ color: 'var(--color-ink)', fontWeight: 600 }}>Research Tool Disclaimer:</strong>{' '}
          EB-MRA is a self-assessment instrument intended for educational and research purposes only.
          It has not been formally validated in a clinical population and does not constitute a
          diagnostic tool, clinical decision support, or medical advice. Results should not be used
          to guide patient care, certification, or professional credentialing decisions.
          The instrument is provided "as is" and the author makes no warranties regarding its
          accuracy, completeness, or suitability for any particular purpose.
        </p>
      </div>

      {/* ── 7. Bottom bar ───────────────────────────────────── */}
      <div style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: 'var(--space-4)',
        padding: 'var(--space-5) 0',
        flexWrap: 'wrap',
      }}>
        <span style={{
          fontFamily: 'var(--font-body)',
          fontSize: 'var(--text-xs)',
          color: 'var(--color-ink-faint)',
          fontStyle: 'italic',
        }}>
          Rigorous. Reflective. Evidence-grounded.
        </span>
        <span style={{
          fontFamily: 'ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace',
          fontSize: '11px',
          color: 'var(--color-ink-faint)',
          letterSpacing: '0.04em',
        }}>
          EB-MRA v1.0.0
        </span>
      </div>

    </PageShell>
  )
}
