import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

// Core layout
import CustomCursor from './components/CustomCursor';
import ParticleBackground from './components/ParticleBackground';
import Navbar from './components/Navbar';
import Footer from './components/Footer';

// Sections
import HeroSection from './sections/HeroSection';
import AboutSection from './sections/AboutSection';
import SkillsSection from './sections/SkillsSection';
import ProjectsSection from './sections/ProjectsSection';
import ExperienceSection from './sections/ExperienceSection';
import ContactSection from './sections/ContactSection';

// ─── Page Loader ─────────────────────────────────────
function PageLoader({ onDone }) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(onDone, 300);
          return 100;
        }
        return prev + Math.random() * 18 + 5;
      });
    }, 80);
    return () => clearInterval(interval);
  }, [onDone]);

  return (
    <motion.div
      exit={{ opacity: 0, scale: 1.05 }}
      transition={{ duration: 0.6, ease: [0.23, 1, 0.32, 1] }}
      style={{
        position: 'fixed', inset: 0, zIndex: 99999,
        background: 'var(--bg-primary)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        flexDirection: 'column', gap: '32px',
      }}
    >
      {/* Logo mark */}
      <motion.div
        animate={{ scale: [1, 1.08, 1] }}
        transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
        style={{
          width: '64px', height: '64px', borderRadius: '18px',
          background: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
          boxShadow: '0 0 40px rgba(99,102,241,0.5)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontSize: '1.8rem',
        }}
      >
        ⚡
      </motion.div>

      <div style={{ textAlign: 'center' }}>
        <div className="font-space" style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: '8px', letterSpacing: '-0.01em' }}>
          rasmi<span style={{ color: 'var(--accent-primary)' }}>.</span>dev
        </div>
        <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', letterSpacing: '0.08em' }}>
          Loading experience...
        </div>
      </div>

      {/* Progress bar */}
      <div style={{ width: '200px', height: '3px', background: 'rgba(255,255,255,0.08)', borderRadius: '99px', overflow: 'hidden' }}>
        <motion.div
          style={{
            height: '100%',
            background: 'linear-gradient(90deg, #6366f1, #8b5cf6, #22d3ee)',
            borderRadius: '99px',
          }}
          animate={{ width: `${Math.min(progress, 100)}%` }}
          transition={{ duration: 0.15 }}
        />
      </div>

      <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)', fontVariantNumeric: 'tabular-nums' }}>
        {Math.round(Math.min(progress, 100))}%
      </span>
    </motion.div>
  );
}

// ─── Grad mesh background ─────────────────────────────
function GradientMesh() {
  return (
    <div style={{ position: 'fixed', inset: 0, pointerEvents: 'none', zIndex: 0, overflow: 'hidden' }}>
      {/* Animated gradient orbs */}
      <motion.div
        animate={{
          x: [0, 60, -30, 0],
          y: [0, -40, 60, 0],
        }}
        transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }}
        style={{
          position: 'absolute', top: '-15%', left: '-5%',
          width: '700px', height: '700px', borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(99,102,241,0.06) 0%, transparent 65%)',
        }}
      />
      <motion.div
        animate={{
          x: [0, -80, 40, 0],
          y: [0, 60, -50, 0],
        }}
        transition={{ duration: 22, repeat: Infinity, ease: 'easeInOut', delay: 3 }}
        style={{
          position: 'absolute', bottom: '-10%', right: '-10%',
          width: '600px', height: '600px', borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(139,92,246,0.06) 0%, transparent 65%)',
        }}
      />
      <motion.div
        animate={{
          x: [0, 40, -60, 0],
          y: [0, -60, 30, 0],
        }}
        transition={{ duration: 26, repeat: Infinity, ease: 'easeInOut', delay: 6 }}
        style={{
          position: 'absolute', top: '40%', left: '40%',
          width: '400px', height: '400px', borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(34,211,238,0.04) 0%, transparent 65%)',
        }}
      />
    </div>
  );
}

// ─── Section divider ─────────────────────────────────
function Divider() {
  return (
    <div style={{
      height: '1px',
      background: 'linear-gradient(to right, transparent, rgba(255,255,255,0.06), transparent)',
      margin: '0 24px',
    }} />
  );
}

// ─── Main App ────────────────────────────────────────
export default function App() {
  const [loading, setLoading] = useState(true);

  return (
    <>
      {/* Noise overlay for texture */}
      <div className="noise-overlay" />

      {/* Animated background mesh */}
      <GradientMesh />

      {/* Particle system */}
      <ParticleBackground />

      {/* Custom cursor (desktop only) */}
      <CustomCursor />

      {/* Page loader */}
      <AnimatePresence>
        {loading && <PageLoader onDone={() => setLoading(false)} />}
      </AnimatePresence>

      {/* Main content */}
      <AnimatePresence>
        {!loading && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
            style={{ position: 'relative', zIndex: 1 }}
          >
            <Navbar />

            <main>
              <HeroSection />
              <Divider />
              <AboutSection />
              <Divider />
              <SkillsSection />
              <Divider />
              <ProjectsSection />
              <Divider />
              <ExperienceSection />
              <Divider />
              <ContactSection />
            </main>

            <Footer />
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
