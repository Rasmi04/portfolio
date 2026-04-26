import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { MapPin, Mail, Coffee, Zap } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';

function RevealText({ children, delay = 0, style = {} }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, delay, ease: [0.23, 1, 0.32, 1] }}
      style={style}
    >
      {children}
    </motion.div>
  );
}

const traits = [
  { icon: Coffee, label: 'Built projects over coffee', color: '#f59e0b' },
  { icon: Zap, label: 'Obsessed with 60fps', color: '#22d3ee' },
  { icon: MapPin, label: personalInfo.location, color: '#ec4899' },
  { icon: Mail, label: personalInfo.email, color: '#6366f1' },
];

export default function AboutSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="about" className="section-padding" style={{ position: 'relative' }}>
      {/* Background glow */}
      <div style={{
        position: 'absolute', top: '20%', right: '-10%',
        width: '500px', height: '500px', borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(139,92,246,0.08), transparent 70%)',
        pointerEvents: 'none',
      }} />

      <div className="container-custom">
        {/* Section Label */}
        <RevealText>
          <div style={{ marginBottom: '64px', textAlign: 'center' }}>
            <div style={{
              display: 'inline-block', fontSize: '0.75rem', fontWeight: 600,
              letterSpacing: '0.12em', color: 'var(--accent-primary)',
              textTransform: 'uppercase', marginBottom: '12px',
            }}>
              About Me
            </div>
            <h2 className="font-space" style={{
              fontSize: 'clamp(2rem, 4vw, 3rem)', fontWeight: 800,
              letterSpacing: '-0.02em', lineHeight: 1.15,
            }}>
              The person behind the{' '}
              <span className="gradient-text">keyboard</span>
            </h2>
          </div>
        </RevealText>

        <div ref={ref} style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '80px', alignItems: 'center' }} className="about-grid">
          {/* Left — Visual */}
          <div style={{ position: 'relative' }}>
            <motion.div
              initial={{ opacity: 0, scale: 0.9, x: -40 }}
              animate={inView ? { opacity: 1, scale: 1, x: 0 } : {}}
              transition={{ duration: 0.9, ease: [0.23, 1, 0.32, 1] }}
            >
              {/* Main card */}
              <div className="gradient-border" style={{
                padding: '40px', borderRadius: '24px',
                background: 'var(--bg-card)',
              }}>
                {/* Code snippet decoration */}
                <div style={{
                  fontFamily: "'Space Mono', monospace",
                  fontSize: '0.82rem',
                  color: 'var(--text-muted)',
                  lineHeight: 2,
                  marginBottom: '24px',
                }}>
                  <span style={{ color: '#8b5cf6' }}>const</span>{' '}
                  <span style={{ color: '#22d3ee' }}>developer</span>{' '}
                  <span style={{ color: '#f0f0ff' }}>=</span>{' '}
                  <span style={{ color: '#f0f0ff' }}>{'{'}</span>
                  <br />
                  &nbsp;&nbsp;<span style={{ color: '#ec4899' }}>name</span>:
                  <span style={{ color: '#f59e0b' }}> "{personalInfo.name}"</span>,<br />
                  &nbsp;&nbsp;<span style={{ color: '#ec4899' }}>role</span>:
                  <span style={{ color: '#f59e0b' }}> "{personalInfo.role}"</span>,<br />
                  &nbsp;&nbsp;<span style={{ color: '#ec4899' }}>location</span>:
                  <span style={{ color: '#f59e0b' }}> "{personalInfo.location}"</span>,<br />
                  &nbsp;&nbsp;<span style={{ color: '#ec4899' }}>coffee</span>:
                  <span style={{ color: '#22d3ee' }}> true</span>,<br />
                  &nbsp;&nbsp;<span style={{ color: '#ec4899' }}>openToWork</span>:
                  <span style={{ color: '#22d3ee' }}> true</span>,<br />
                  <span style={{ color: '#f0f0ff' }}>{'}'}</span>
                </div>

                {/* Trait badges */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                  {traits.map(({ icon: Icon, label, color }, i) => (
                    <motion.div
                      key={label}
                      initial={{ opacity: 0, x: -20 }}
                      animate={inView ? { opacity: 1, x: 0 } : {}}
                      transition={{ delay: 0.3 + i * 0.1, duration: 0.5 }}
                      style={{
                        display: 'flex', alignItems: 'center', gap: '12px',
                        padding: '10px 14px', borderRadius: '10px',
                        background: 'rgba(255,255,255,0.03)',
                        border: '1px solid rgba(255,255,255,0.06)',
                      }}
                    >
                      <Icon size={16} color={color} />
                      <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>{label}</span>
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.div>

            {/* Decorative ring */}
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
              style={{
                position: 'absolute', top: '-30px', right: '-30px',
                width: '120px', height: '120px', borderRadius: '50%',
                border: '1px dashed rgba(99,102,241,0.3)',
                pointerEvents: 'none',
              }}
            />
          </div>

          {/* Right — Bio */}
          <div>
            <RevealText delay={0.1}>
              <p style={{ fontSize: '1.08rem', color: 'var(--text-secondary)', lineHeight: 1.8, marginBottom: '20px' }}>
                {personalInfo.bio}
              </p>
            </RevealText>
            <RevealText delay={0.2}>
              <p style={{ fontSize: '1.05rem', color: 'var(--text-secondary)', lineHeight: 1.8, marginBottom: '36px' }}>
                {personalInfo.bio2}
              </p>
            </RevealText>

            {/* Quick facts */}
            <RevealText delay={0.3}>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                {[
                  { label: 'Specialization', value: 'AI & Machine Learning' },
                  { label: 'Stack', value: 'Java · Python · CV/ML' },
                  { label: 'Education', value: 'B.Tech CSE (AI/ML)' },
                  { label: 'CGPA', value: '8.67 / 10 ✓' },
                ].map(({ label, value }) => (
                  <div
                    key={label}
                    style={{
                      padding: '16px', borderRadius: '12px',
                      background: 'rgba(255,255,255,0.03)',
                      border: '1px solid rgba(255,255,255,0.07)',
                    }}
                  >
                    <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)', marginBottom: '4px', letterSpacing: '0.05em', textTransform: 'uppercase' }}>
                      {label}
                    </div>
                    <div style={{ fontSize: '0.88rem', fontWeight: 600, color: 'var(--text-primary)' }}>
                      {value}
                    </div>
                  </div>
                ))}
              </div>
            </RevealText>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .about-grid { grid-template-columns: 1fr !important; gap: 40px !important; }
        }
      `}</style>
    </section>
  );
}
