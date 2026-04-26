import { useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { skills } from '../data/portfolioData';

// Dynamically generate categories from the skills data so empty ones never show
const categories = ['All', ...new Set(skills.map(s => s.category))];

function SkillTag({ skill, index, inView }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9, y: 10 }}
      animate={inView ? { opacity: 1, scale: 1, y: 0 } : {}}
      transition={{ delay: index * 0.05, duration: 0.4 }}
      whileHover={{ y: -4, scale: 1.05 }}
      style={{
        display: 'inline-flex', alignItems: 'center', gap: '10px',
        padding: '12px 20px', borderRadius: '12px',
        background: 'rgba(255,255,255,0.03)',
        border: '1px solid rgba(255,255,255,0.08)',
        color: 'var(--text-primary)', cursor: 'default',
        boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
        transition: 'all 0.2s ease',
      }}
      onMouseEnter={e => {
        e.currentTarget.style.background = 'rgba(99,102,241,0.1)';
        e.currentTarget.style.borderColor = 'rgba(99,102,241,0.4)';
      }}
      onMouseLeave={e => {
        e.currentTarget.style.background = 'rgba(255,255,255,0.03)';
        e.currentTarget.style.borderColor = 'rgba(255,255,255,0.08)';
      }}
    >
      <span style={{ fontSize: '1.2rem' }}>{skill.icon}</span>
      <span style={{ fontSize: '0.92rem', fontWeight: 500 }}>{skill.name}</span>
    </motion.div>
  );
}

export default function SkillsSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });
  const [activeCategory, setActiveCategory] = useState('All');

  const filtered = skills.filter(s => activeCategory === 'All' || s.category === activeCategory);

  return (
    <section id="skills" className="section-padding" style={{ position: 'relative' }}>
      <div style={{
        position: 'absolute', top: '30%', left: '-5%',
        width: '400px', height: '400px', borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(99,102,241,0.07), transparent 70%)',
        pointerEvents: 'none',
      }} />

      <div className="container-custom">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          style={{ textAlign: 'center', marginBottom: '60px' }}
        >
          <div style={{
            fontSize: '0.75rem', fontWeight: 600, letterSpacing: '0.12em',
            color: 'var(--accent-primary)', textTransform: 'uppercase', marginBottom: '12px',
          }}>
            Skills & Expertise
          </div>
          <h2 className="font-space" style={{
            fontSize: 'clamp(2rem, 4vw, 3rem)', fontWeight: 800,
            letterSpacing: '-0.02em', lineHeight: 1.15,
          }}>
            My technical{' '}
            <span className="gradient-text">arsenal</span>
          </h2>
          <p style={{ color: 'var(--text-secondary)', marginTop: '16px', maxWidth: '500px', margin: '16px auto 0' }}>
            A curated set of tools, languages, and technologies I use to build intelligent systems and web applications.
          </p>
        </motion.div>

        {/* Controls */}
        <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '48px' }}>
          {/* Category Filter */}
          <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', justifyContent: 'center' }}>
            {categories.map(cat => (
              <motion.button
                key={cat}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setActiveCategory(cat)}
                style={{
                  padding: '8px 18px', borderRadius: '99px', fontSize: '0.85rem',
                  fontWeight: 500, cursor: 'pointer', fontFamily: 'inherit',
                  border: '1px solid',
                  borderColor: activeCategory === cat ? 'rgba(99,102,241,0.6)' : 'rgba(255,255,255,0.08)',
                  background: activeCategory === cat ? 'rgba(99,102,241,0.15)' : 'transparent',
                  color: activeCategory === cat ? '#a5b4fc' : 'var(--text-muted)',
                  transition: 'all 0.2s ease',
                }}
              >
                {cat}
              </motion.button>
            ))}
          </div>
        </div>

        {/* Skills Display */}
        <div ref={ref} style={{ 
          display: 'flex', flexWrap: 'wrap', gap: '16px', justifyContent: 'center', 
          maxWidth: '900px', margin: '0 auto' 
        }}>
          {filtered.map((skill, i) => (
            <SkillTag key={skill.name} skill={skill} index={i} inView={inView} />
          ))}
        </div>
      </div>
    </section>
  );
}
