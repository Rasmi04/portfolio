import { useEffect, useRef, useState } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { GitBranch, Globe, AtSign, ArrowDown, Download, Sparkles } from 'lucide-react';
import { personalInfo, stats } from '../data/portfolioData';

// Floating orb component
function FloatingOrb({ x, y, size, color, delay, parallaxStrength }) {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const springX = useSpring(mouseX, { stiffness: 40, damping: 25 });
  const springY = useSpring(mouseY, { stiffness: 40, damping: 25 });

  useEffect(() => {
    const handleMove = (e) => {
      const cx = window.innerWidth / 2;
      const cy = window.innerHeight / 2;
      mouseX.set((e.clientX - cx) * parallaxStrength);
      mouseY.set((e.clientY - cy) * parallaxStrength);
    };
    window.addEventListener('mousemove', handleMove);
    return () => window.removeEventListener('mousemove', handleMove);
  }, []);

  return (
    <motion.div
      style={{ x: springX, y: springY, position: 'absolute', left: x, top: y }}
      animate={{ y: [0, -20, 0] }}
      transition={{ duration: 6 + delay, repeat: Infinity, ease: 'easeInOut', delay }}
    >
      <div style={{
        width: size, height: size, borderRadius: '50%',
        background: color, filter: 'blur(60px)', opacity: 0.4,
      }} />
    </motion.div>
  );
}

// Floating UI card
function FloatingCard({ children, x, y, delay, parallaxStrength = 0.02 }) {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const springX = useSpring(mouseX, { stiffness: 50, damping: 30 });
  const springY = useSpring(mouseY, { stiffness: 50, damping: 30 });

  useEffect(() => {
    const handleMove = (e) => {
      const cx = window.innerWidth / 2;
      const cy = window.innerHeight / 2;
      mouseX.set((e.clientX - cx) * parallaxStrength);
      mouseY.set((e.clientY - cy) * parallaxStrength);
    };
    window.addEventListener('mousemove', handleMove);
    return () => window.removeEventListener('mousemove', handleMove);
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay, duration: 0.8, ease: [0.23, 1, 0.32, 1] }}
      style={{ x: springX, y: springY, position: 'absolute', left: x, top: y }}
    >
      <motion.div
        animate={{ y: [0, -8, 0] }}
        transition={{ duration: 4 + delay, repeat: Infinity, ease: 'easeInOut', delay: delay * 0.5 }}
      >
        {children}
      </motion.div>
    </motion.div>
  );
}

export default function HeroSection() {
  const [currentRole, setCurrentRole] = useState(0);
  const roles = ['AI/ML Engineering Student', 'Research Intern @ IIIT Hyd', 'NLP & LLM Enthusiast', 'Competitive Programmer'];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentRole(r => (r + 1) % roles.length);
    }, 2800);
    return () => clearInterval(interval);
  }, []);

  const containerVariants = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.12 } },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.23, 1, 0.32, 1] } },
  };

  return (
    <section
      id="hero"
      style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        position: 'relative',
        overflow: 'hidden',
        paddingTop: '80px',
      }}
    >
      {/* Background gradient orbs */}
      <FloatingOrb x="5%" y="10%" size="500px" color="radial-gradient(circle, #6366f1, transparent)" delay={0} parallaxStrength={0.012} />
      <FloatingOrb x="60%" y="40%" size="400px" color="radial-gradient(circle, #8b5cf6, transparent)" delay={2} parallaxStrength={0.018} />
      <FloatingOrb x="75%" y="5%" size="300px" color="radial-gradient(circle, #22d3ee, transparent)" delay={1} parallaxStrength={0.008} />

      {/* Content */}
      <div className="container-custom" style={{ position: 'relative', zIndex: 2 }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '80px', alignItems: 'center' }}>
          {/* Left — Text */}
          <motion.div variants={containerVariants} initial="hidden" animate="visible">
            {/* Badge */}
            <motion.div variants={itemVariants}>
              <div style={{
                display: 'inline-flex', alignItems: 'center', gap: '8px',
                padding: '6px 16px', borderRadius: '99px',
                background: 'rgba(99,102,241,0.1)', border: '1px solid rgba(99,102,241,0.3)',
                fontSize: '0.78rem', fontWeight: 500, color: '#a5b4fc',
                marginBottom: '24px', letterSpacing: '0.05em',
              }}>
                <Sparkles size={12} />
                AVAILABLE FOR WORK
              </div>
            </motion.div>

            {/* Name */}
            <motion.h1
              variants={itemVariants}
              className="font-space"
              style={{
                fontSize: 'clamp(3rem, 6vw, 5.5rem)',
                fontWeight: 800,
                lineHeight: 1.05,
                letterSpacing: '-0.03em',
                marginBottom: '12px',
              }}
            >
              Hi, I'm{' '}
              <span className="gradient-text">{personalInfo.name}</span>
            </motion.h1>

            {/* Animated Role */}
            <motion.div variants={itemVariants} style={{ marginBottom: '20px', height: '48px', overflow: 'hidden' }}>
              <motion.div
                key={currentRole}
                initial={{ y: 40, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: -40, opacity: 0 }}
                transition={{ duration: 0.5, ease: [0.23, 1, 0.32, 1] }}
                className="font-space"
                style={{ fontSize: 'clamp(1.2rem, 2.5vw, 1.8rem)', fontWeight: 600, color: 'var(--accent-cyan)' }}
              >
                {roles[currentRole]}
              </motion.div>
            </motion.div>

            {/* Tagline */}
            <motion.p
              variants={itemVariants}
              style={{
                fontSize: '1.05rem', color: 'var(--text-secondary)',
                lineHeight: 1.75, marginBottom: '40px', maxWidth: '480px',
              }}
            >
              {personalInfo.tagline}
            </motion.p>

            {/* CTAs */}
            <motion.div variants={itemVariants} style={{ display: 'flex', gap: '16px', flexWrap: 'wrap', marginBottom: '48px' }}>
              <motion.button
                whileHover={{ scale: 1.05, boxShadow: '0 0 40px rgba(99,102,241,0.5)' }}
                whileTap={{ scale: 0.97 }}
                onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}
                style={{
                  padding: '14px 32px', borderRadius: '12px',
                  background: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
                  border: 'none', color: 'white', fontSize: '0.95rem',
                  fontWeight: 600, cursor: 'pointer', fontFamily: 'inherit',
                  letterSpacing: '0.01em',
                }}
              >
                View My Work
              </motion.button>

              <motion.a
                href={personalInfo.resume}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.97 }}
                style={{
                  padding: '14px 28px', borderRadius: '12px',
                  background: 'transparent', border: '1px solid rgba(255,255,255,0.15)',
                  color: 'var(--text-primary)', fontSize: '0.95rem',
                  fontWeight: 500, cursor: 'pointer', fontFamily: 'inherit',
                  display: 'inline-flex', alignItems: 'center', gap: '8px',
                  textDecoration: 'none', backdropFilter: 'blur(10px)',
                }}
              >
                <Download size={16} /> Resume
              </motion.a>
            </motion.div>

            {/* Social Links */}
            <motion.div variants={itemVariants} style={{ display: 'flex', gap: '16px' }}>
              {[
                { icon: GitBranch, label: 'GitHub', href: personalInfo.github },
                { icon: Globe, label: 'LinkedIn', href: personalInfo.linkedin },
                { icon: AtSign, label: 'Twitter', href: personalInfo.twitter },
              ].map(({ icon: Icon, label, href }) => (
                <motion.a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ y: -3, scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  title={label}
                  style={{
                    width: '44px', height: '44px', borderRadius: '10px',
                    background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    color: 'var(--text-secondary)', textDecoration: 'none',
                    transition: 'all 0.2s ease',
                  }}
                >
                  <Icon size={18} />
                </motion.a>
              ))}
            </motion.div>
          </motion.div>

          {/* Right — Visual Cards */}
          <div style={{ position: 'relative', height: '500px', display: 'none' }} className="hero-visual">
            {/* Main orb */}
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
              style={{
                position: 'absolute', top: '50%', left: '50%',
                transform: 'translate(-50%, -50%)',
                width: '280px', height: '280px',
              }}
            >
              <div style={{
                width: '100%', height: '100%', borderRadius: '50%',
                background: 'conic-gradient(from 0deg, #6366f1, #8b5cf6, #22d3ee, #6366f1)',
                filter: 'blur(2px)', opacity: 0.3,
              }} />
            </motion.div>

            {/* Center avatar placeholder */}
            <motion.div
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.5, duration: 1, ease: [0.23, 1, 0.32, 1] }}
              style={{
                position: 'absolute', top: '50%', left: '50%',
                transform: 'translate(-50%, -50%)',
                width: '200px', height: '200px', borderRadius: '50%',
                background: 'linear-gradient(135deg, #6366f1, #8b5cf6, #22d3ee)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: '5rem',
                boxShadow: '0 0 60px rgba(99,102,241,0.4)',
                animation: 'pulse-glow 3s ease-in-out infinite',
              }}
            >
              👨‍💻
            </motion.div>

            {/* Floating Cards */}
            <FloatingCard x="0%" y="5%" delay={0.8} parallaxStrength={0.025}>
              <div className="glass" style={{ padding: '12px 16px', borderRadius: '12px', minWidth: '150px' }}>
                <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)', marginBottom: '4px' }}>TECH STACK</div>
                <div style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--text-primary)' }}>React + Node.js</div>
                <div style={{ display: 'flex', gap: '4px', marginTop: '6px' }}>
                  {['⚛️', '🟢', '🐍', '🔥'].map(e => (
                    <span key={e} style={{ fontSize: '1rem' }}>{e}</span>
                  ))}
                </div>
              </div>
            </FloatingCard>

            <FloatingCard x="55%" y="2%" delay={1.0} parallaxStrength={0.018}>
              <div className="glass" style={{ padding: '12px 16px', borderRadius: '12px' }}>
                <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)', marginBottom: '4px' }}>PROJECTS</div>
                <div style={{ fontSize: '1.6rem', fontWeight: 800, color: 'var(--accent-primary)' }}>8+</div>
                <div style={{ fontSize: '0.72rem', color: 'var(--text-secondary)' }}>Shipped & Live</div>
              </div>
            </FloatingCard>

            <FloatingCard x="5%" y="72%" delay={1.2} parallaxStrength={0.03}>
              <div className="glass" style={{ padding: '12px 16px', borderRadius: '12px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#22d3ee', boxShadow: '0 0 8px #22d3ee' }} />
                  <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Available for projects</span>
                </div>
              </div>
            </FloatingCard>

            <FloatingCard x="55%" y="75%" delay={1.1} parallaxStrength={0.022}>
              <div className="glass" style={{ padding: '12px 16px', borderRadius: '12px' }}>
                <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)', marginBottom: '4px' }}>EXPERIENCE</div>
                <div style={{ fontSize: '1.6rem', fontWeight: 800, color: 'var(--accent-secondary)' }}>2+</div>
                <div style={{ fontSize: '0.72rem', color: 'var(--text-secondary)' }}>Years Building</div>
              </div>
            </FloatingCard>
          </div>
        </div>

        {/* Stats row */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2, duration: 0.8 }}
          style={{
            display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)',
            gap: '16px', marginTop: '80px',
          }}
          className="stats-grid"
        >
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              whileHover={{ y: -4, scale: 1.02 }}
              className="glass"
              style={{
                padding: '20px 24px', borderRadius: '16px',
                textAlign: 'center', cursor: 'default',
                transition: 'all 0.3s ease',
              }}
            >
              <div style={{ fontSize: '1.8rem', marginBottom: '4px' }}>{stat.icon}</div>
              <div className="font-space gradient-text" style={{ fontSize: '1.6rem', fontWeight: 800, lineHeight: 1.1 }}>
                {stat.value}
              </div>
              <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '4px', letterSpacing: '0.03em' }}>
                {stat.label.toUpperCase()}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* Scroll cue */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
        style={{
          position: 'absolute', bottom: '40px', left: '50%',
          transform: 'translateX(-50%)', display: 'flex',
          flexDirection: 'column', alignItems: 'center', gap: '8px',
        }}
      >
        <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)', letterSpacing: '0.1em' }}>SCROLL</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
        >
          <ArrowDown size={16} color="var(--text-muted)" />
        </motion.div>
      </motion.div>

      <style>{`
        @media (min-width: 768px) { .hero-visual { display: block !important; } }
        @media (max-width: 768px) {
          .stats-grid { grid-template-columns: repeat(2, 1fr) !important; }
          #hero > div > div { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
}
