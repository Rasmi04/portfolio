import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Briefcase, GraduationCap, Trophy, Award } from 'lucide-react';
import { experience, education, certifications, achievements } from '../data/portfolioData';

const typeIcons = {
  internship: Briefcase,
  education: GraduationCap,
};

function TimelineItem({ item, index, total }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });
  const isLeft = index % 2 === 0;
  const Icon = typeIcons[item.type] || Briefcase;

  return (
    <div ref={ref} style={{
      display: 'grid',
      gridTemplateColumns: '1fr 60px 1fr',
      gap: '0',
      position: 'relative',
    }}>
      {/* Left content */}
      <motion.div
        className={`timeline-left ${!isLeft ? 'is-empty' : ''}`}
        initial={{ opacity: 0, x: -40 }}
        animate={inView ? { opacity: 1, x: 0 } : {}}
        transition={{ duration: 0.7, ease: [0.23, 1, 0.32, 1] }}
        style={{ paddingRight: '40px', paddingBottom: '60px', display: 'flex', justifyContent: 'flex-end' }}
      >
        {isLeft && (
          <ExperienceCard item={item} color={item.color} inView={inView} />
        )}
      </motion.div>

      {/* Center timeline */}
      <div className="timeline-center" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', position: 'relative' }}>
        <motion.div
          initial={{ scale: 0 }}
          animate={inView ? { scale: 1 } : {}}
          transition={{ delay: 0.2, duration: 0.5, type: 'spring' }}
          style={{
            width: '48px', height: '48px', borderRadius: '50%',
            background: `linear-gradient(135deg, ${item.color}, ${item.color}88)`,
            border: '3px solid var(--bg-primary)',
            boxShadow: `0 0 20px ${item.color}60`,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            zIndex: 2, flexShrink: 0, marginTop: '8px',
          }}
        >
          <Icon size={18} color="white" />
        </motion.div>

        {index < total - 1 && (
          <motion.div
            initial={{ scaleY: 0 }}
            animate={inView ? { scaleY: 1 } : {}}
            transition={{ delay: 0.4, duration: 0.6 }}
            style={{
              flex: 1, width: '1px',
              background: `linear-gradient(to bottom, ${item.color}60, transparent)`,
              transformOrigin: 'top', minHeight: '100px',
            }}
          />
        )}
      </div>

      {/* Right content */}
      <motion.div
        className={`timeline-right ${isLeft ? 'is-empty' : ''}`}
        initial={{ opacity: 0, x: 40 }}
        animate={inView ? { opacity: 1, x: 0 } : {}}
        transition={{ duration: 0.7, ease: [0.23, 1, 0.32, 1] }}
        style={{ paddingLeft: '40px', paddingBottom: '60px', display: 'flex', justifyContent: 'flex-start' }}
      >
        {!isLeft && (
          <ExperienceCard item={item} color={item.color} inView={inView} />
        )}
      </motion.div>
    </div>
  );
}

function ExperienceCard({ item, color, inView }) {
  return (
    <motion.div
      whileHover={{ y: -4, scale: 1.01 }}
      style={{
        background: 'var(--bg-card)',
        border: '1px solid var(--border-subtle)',
        borderRadius: '18px', padding: '24px',
        backdropFilter: 'blur(20px)',
        maxWidth: '380px', width: '100%',
        transition: 'all 0.3s ease',
        borderLeft: `3px solid ${color}`,
      }}
    >

      <h3 className="font-space" style={{
        fontSize: '1rem', fontWeight: 700, color: 'var(--text-primary)',
        marginBottom: '4px', lineHeight: 1.3,
      }}>
        {item.role}
      </h3>
      <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', fontWeight: 500, marginBottom: '14px' }}>
        @ {item.company}
      </div>
      <p style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: 1.7, marginBottom: '16px' }}>
        {item.description}
      </p>
      <ul style={{ listStyle: 'none', padding: 0, marginBottom: '16px' }}>
        {item.achievements.map((ach, i) => (
          <motion.li
            key={i}
            initial={{ opacity: 0, x: -10 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.4 + i * 0.08 }}
            style={{
              fontSize: '0.8rem', color: 'var(--text-secondary)',
              marginBottom: '6px', display: 'flex', gap: '8px', alignItems: 'flex-start',
            }}
          >
            <span style={{ color, flexShrink: 0, marginTop: '2px' }}>▸</span>
            {ach}
          </motion.li>
        ))}
      </ul>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
        {item.tech.map(t => (
          <span key={t} style={{
            padding: '2px 9px', borderRadius: '99px', fontSize: '0.7rem',
            fontWeight: 500, background: `${color}12`,
            border: `1px solid ${color}30`, color: color,
          }}>
            {t}
          </span>
        ))}
      </div>
    </motion.div>
  );
}

function SectionLabel({ children }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      style={{
        display: 'flex', alignItems: 'center', gap: '16px',
        marginBottom: '40px', marginTop: '80px',
      }}
    >
      <div style={{
        fontSize: '0.75rem', fontWeight: 700, letterSpacing: '0.12em',
        color: 'var(--accent-primary)', textTransform: 'uppercase',
        padding: '4px 12px', borderRadius: '99px',
        background: 'rgba(99,102,241,0.1)',
        border: '1px solid rgba(99,102,241,0.2)',
      }}>
        {children}
      </div>
      <div style={{ flex: 1, height: '1px', background: 'linear-gradient(to right, rgba(99,102,241,0.3), transparent)' }} />
    </motion.div>
  );
}

export default function ExperienceSection() {
  return (
    <section id="experience" className="section-padding" style={{ position: 'relative' }}>
      <div style={{
        position: 'absolute', top: '20%', left: '-8%',
        width: '350px', height: '350px', borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(236,72,153,0.06), transparent 70%)',
        pointerEvents: 'none',
      }} />

      <div className="container-custom">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          style={{ textAlign: 'center', marginBottom: '80px' }}
        >
          <div style={{
            fontSize: '0.75rem', fontWeight: 600, letterSpacing: '0.12em',
            color: 'var(--accent-primary)', textTransform: 'uppercase', marginBottom: '12px',
          }}>
            Journey
          </div>
          <h2 className="font-space" style={{
            fontSize: 'clamp(2rem, 4vw, 3rem)', fontWeight: 800,
            letterSpacing: '-0.02em', lineHeight: 1.15,
          }}>
            Experience &{' '}
            <span className="gradient-text">Growth</span>
          </h2>
          <p style={{ color: 'var(--text-secondary)', marginTop: '16px', maxWidth: '500px', margin: '16px auto 0' }}>
            From research internships to hackathon wins — building real impact one project at a time.
          </p>
        </motion.div>

        {/* ── Experience Timeline ─────────────────── */}
        <SectionLabel>Internships</SectionLabel>
        <div style={{ position: 'relative' }} className="timeline-container">
          {experience.map((item, i) => (
            <TimelineItem key={item.id} item={item} index={i} total={experience.length} />
          ))}
        </div>

        {/* ── Education ──────────────────────────── */}
        <SectionLabel>Education</SectionLabel>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '24px', marginBottom: '16px' }}>
          {education.map((edu, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.6 }}
              whileHover={{ y: -4 }}
              style={{
                background: 'var(--bg-card)',
                border: '1px solid var(--border-subtle)',
                borderRadius: '20px', padding: '28px',
                borderLeft: `3px solid ${edu.color}`,
                backdropFilter: 'blur(20px)',
              }}
            >
              <div style={{ fontSize: '2rem', marginBottom: '12px' }}>{edu.icon}</div>
              <div style={{
                display: 'inline-block', fontSize: '0.72rem', fontWeight: 600,
                letterSpacing: '0.06em', color: edu.color,
                background: `${edu.color}15`, padding: '3px 10px',
                borderRadius: '99px', marginBottom: '12px',
              }}>
                {edu.period}
              </div>
              <h3 className="font-space" style={{ fontSize: '1rem', fontWeight: 700, marginBottom: '6px', color: 'var(--text-primary)' }}>
                {edu.institution}
              </h3>
              <p style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: '14px' }}>
                {edu.degree}
              </p>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <span style={{
                  padding: '4px 12px', borderRadius: '99px', fontSize: '0.78rem',
                  fontWeight: 700, background: `${edu.color}20`,
                  border: `1px solid ${edu.color}40`, color: edu.color,
                }}>
                  CGPA: {edu.cgpa}
                </span>
                <span style={{
                  padding: '4px 12px', borderRadius: '99px', fontSize: '0.78rem',
                  fontWeight: 500, background: 'rgba(255,255,255,0.04)',
                  border: '1px solid rgba(255,255,255,0.08)', color: 'var(--text-secondary)',
                }}>
                  {edu.year}
                </span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* ── Certifications ─────────────────────── */}
        <SectionLabel>Certifications</SectionLabel>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '16px', marginBottom: '16px' }}>
          {certifications.map((cert, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08, duration: 0.5 }}
              whileHover={{ y: -4, scale: 1.02 }}
              style={{
                background: 'var(--bg-card)',
                border: '1px solid var(--border-subtle)',
                borderRadius: '16px', padding: '20px',
                textAlign: 'center',
                borderTop: `3px solid ${cert.color}`,
                backdropFilter: 'blur(20px)',
                cursor: 'default',
              }}
            >
              <div style={{ fontSize: '2rem', marginBottom: '10px' }}>{cert.icon}</div>
              <div style={{ fontSize: '0.88rem', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '4px' }}>
                {cert.name}
              </div>
              <div style={{ fontSize: '0.75rem', color: cert.color, fontWeight: 500 }}>
                {cert.issuer}
              </div>
              <Award size={14} color="var(--text-muted)" style={{ marginTop: '10px' }} />
            </motion.div>
          ))}
        </div>

        {/* ── Achievements ───────────────────────── */}
        <SectionLabel>Achievements</SectionLabel>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '20px' }}>
          {achievements.map((ach, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: i % 2 === 0 ? -30 : 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.6 }}
              whileHover={{ y: -4 }}
              style={{
                background: 'var(--bg-card)',
                border: '1px solid var(--border-subtle)',
                borderRadius: '16px', padding: '24px',
                display: 'flex', gap: '16px', alignItems: 'flex-start',
                borderLeft: `3px solid ${ach.color}`,
                backdropFilter: 'blur(20px)',
              }}
            >
              <div style={{ fontSize: '2.2rem', flexShrink: 0 }}>{ach.icon}</div>
              <div>
                <div style={{ fontSize: '0.88rem', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '4px' }}>
                  {ach.title}
                </div>
                <div style={{ fontSize: '0.75rem', color: ach.color, fontWeight: 600, marginBottom: '6px' }}>
                  {ach.organization}
                </div>
                <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.6, margin: 0 }}>
                  {ach.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .timeline-container > div {
            grid-template-columns: 40px 1fr !important;
          }
          .timeline-container .timeline-left,
          .timeline-container .timeline-right {
            grid-column: 2 !important;
            grid-row: 1 !important;
            padding: 0 0 40px 16px !important;
            justify-content: flex-start !important;
          }
          .timeline-container .timeline-center {
            grid-column: 1 !important;
            grid-row: 1 !important;
          }
          .is-empty {
            display: none !important;
          }
        }
      `}</style>
    </section>
  );
}
