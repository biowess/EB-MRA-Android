// ─────────────────────────────────────────────────────────────
// HomeView — landing page / entry point
//
// Displays the EB-MRA introduction and CTA to start the assessment.
// Links to /assessment to begin the AssessmentRunner flow.
//
// Uses framer-motion for staggered entrance animations:
//   • Eyebrow, title, subtitle, CTA cascade in
// ─────────────────────────────────────────────────────────────

import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import type { Variants } from 'framer-motion'
import styles from './HomeView.module.css'

// ── Animation variants ─────────────────────────────────────

const heroContainer: Variants = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.10,
      delayChildren: 0.05,
    },
  },
}

const heroItem: Variants = {
  hidden: { opacity: 0, y: 16 },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.55,
      ease: [0.25, 0.1, 0.25, 1],
    },
  },
}

export default function HomeView() {
  return (
    <div className="h-dvh w-screen flex flex-col items-center justify-center overflow-hidden">
      <motion.div
        className={styles.root}
        variants={heroContainer}
        initial="hidden"
        animate="show"
      >
        <motion.p
          className={styles.eyebrow}
          aria-label="Tool identifier"
          variants={heroItem}
        >
          EB-MRA · v1.0 · 2026
        </motion.p>

        <motion.h1 className={styles.title} variants={heroItem}>
          Evidence-Based Medical Readiness Assessment
        </motion.h1>

        <motion.p className={styles.subtitle} variants={heroItem}>
          A self-reflection tool for premedical students and early trainees. Understand
          where you stand across eight medical readiness domains and receive a
          detailed, personalised report.
        </motion.p>

        <motion.p className={styles.disclaimer} variants={heroItem}>
          This is an unvalidated self-reflection tool built for fun and peer discussion — not a validated psychometric instrument, and not for admissions, hiring, or clinical/diagnostic use.
        </motion.p>

        <motion.div variants={heroItem}>
          <Link
            to="/assessment"
            className={styles.cta}
            id="home-start-cta"
            aria-label="Begin the Medical Readiness Assessment"
          >
            Begin Assessment
            <span className={styles.ctaArrow} aria-hidden="true">
              <svg
                width="14"
                height="14"
                viewBox="0 0 14 14"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M1 7h12M8 2l5 5-5 5"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </span>
          </Link>
        </motion.div>
      </motion.div>
    </div>
  )
}
