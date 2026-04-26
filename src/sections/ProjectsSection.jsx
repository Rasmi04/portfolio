import { useRef, useState } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import { ExternalLink, GitBranch, X, ArrowRight } from 'lucide-react';
import { projects } from '../data/portfolioData';

function ProjectCard({ project, index, onClick }) {
  const [hovered, setHovered] = useState(false);
  const [tiltX, setTiltX] = useState(0);
  const [tiltY, setTiltY] = useState(0);
  const cardRef = useRef(null);

  const handleMouseMove = (e) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const dx = (e.clientX - cx) / (rect.width / 2);
    const dy = (e.clientY - cy) / (rect.height / 2);
    setTiltX(dy * -8);
    setTiltY(dx * 8);
  };

  const handleMouseLeave = () => {
    setHovered(false);
    setTiltX(0);
    setTiltY(0);
  };

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ delay: index * 0.12, duration: 0.7, ease: [0.23, 1, 0.32, 1] }}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={handleMouseLeave}
      onClick={() => onClick(project)}
      style={{
        cursor: 'pointer',
        transform: `perspective(1000px) rotateX(${tiltX}deg) rotateY(${tiltY}deg) scale(${hovered ? 1.02 : 1})`,
        transition: hovered
          ? 'transform 0.08s ease, box-shadow 0.3s ease'
          : 'transform 0.5s cubic-bezier(0.23,1,0.32,1), box-shadow 0.3s ease',
        borderRadius: '20px',
        background: 'var(--bg-card)',
        border: '1px solid',
        borderColor: hovered ? 'rgba(99,102,241,0.4)' : 'var(--border-subtle)',
        boxShadow: hovered ? `0 30px 60px rgba(0,0,0,0.4), 0 0 40px ${project.glow}` : '0 4px 20px rgba(0,0,0,0.2)',
        backdropFilter: 'blur(20px)',
        overflow: 'hidden',
        position: 'relative',
      }}
    >
      {/* Top gradient banner */}
      <div style={{
        height: '160px',
        background: project.gradient,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        fontSize: '4rem', position: 'relative', overflow: 'hidden',
      }}>
        {/* Shimmer overlay */}
        <motion.div
          animate={{ x: hovered ? ['-100%', '200%'] : '-100%' }}
          transition={{ duration: 0.8, ease: 'easeInOut' }}
          style={{
            position: 'absolute', top: 0, left: 0, right: 0, bottom: 0,
            background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.15), transparent)',
          }}
        />
        <span style={{ position: 'relative', zIndex: 1, filter: 'drop-shadow(0 4px 12px rgba(0,0,0,0.3))' }}>
          {project.emoji}
        </span>
      </div>

      {/* Content */}
      <div style={{ padding: '24px' }}>
        <h3 className="font-space" style={{
          fontSize: '1.05rem', fontWeight: 700, marginBottom: '10px',
          color: 'var(--text-primary)', lineHeight: 1.3,
        }}>
          {project.title}
        </h3>
        <p style={{
          fontSize: '0.85rem', color: 'var(--text-secondary)',
          lineHeight: 1.65, marginBottom: '18px',
        }}>
          {project.description}
        </p>

        {/* Tags */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', marginBottom: '20px' }}>
          {project.tags.map(tag => (
            <span key={tag} style={{
              padding: '3px 10px', borderRadius: '99px', fontSize: '0.72rem',
              fontWeight: 500, background: 'rgba(255,255,255,0.05)',
              border: '1px solid rgba(255,255,255,0.08)', color: 'var(--text-muted)',
            }}>
              {tag}
            </span>
          ))}
        </div>

        {/* CTA */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <motion.span
            animate={{ x: hovered ? 4 : 0 }}
            style={{
              fontSize: '0.82rem', fontWeight: 600,
              color: 'var(--accent-primary)', display: 'flex', alignItems: 'center', gap: '6px',
            }}
          >
            View Details <ArrowRight size={14} />
          </motion.span>
        </div>
      </div>
    </motion.div>
  );
}

function ProjectModal({ project, onClose }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
      style={{
        position: 'fixed', inset: 0, zIndex: 5000,
        background: 'rgba(0,0,0,0.8)', backdropFilter: 'blur(12px)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        padding: '24px',
      }}
    >
      <motion.div
        initial={{ scale: 0.85, opacity: 0, y: 40 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.9, opacity: 0, y: 20 }}
        transition={{ duration: 0.4, ease: [0.23, 1, 0.32, 1] }}
        onClick={e => e.stopPropagation()}
        style={{
          background: 'var(--bg-secondary)', border: '1px solid rgba(255,255,255,0.1)',
          borderRadius: '24px', maxWidth: '680px', width: '100%',
          maxHeight: '90vh', overflow: 'auto',
          boxShadow: `0 40px 100px rgba(0,0,0,0.6), 0 0 60px ${project.glow}`,
        }}
      >
        {/* Hero */}
        <div style={{
          height: '200px', background: project.gradient,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontSize: '5rem', position: 'relative', borderRadius: '24px 24px 0 0',
        }}>
          {project.emoji}
          <button
            onClick={onClose}
            style={{
              position: 'absolute', top: '16px', right: '16px',
              background: 'rgba(0,0,0,0.4)', border: 'none', borderRadius: '50%',
              width: '36px', height: '36px', cursor: 'pointer',
              color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}
          >
            <X size={18} />
          </button>
        </div>

        {/* Content */}
        <div style={{ padding: '32px' }}>
          <div style={{ fontSize: '0.72rem', color: 'var(--accent-primary)', marginBottom: '8px', fontWeight: 600, letterSpacing: '0.05em' }}>
            PROJECT
          </div>
          <h2 className="font-space" style={{ fontSize: '1.5rem', fontWeight: 800, marginBottom: '16px', letterSpacing: '-0.01em' }}>
            {project.title}
          </h2>
          <p style={{ color: 'var(--text-secondary)', lineHeight: 1.8, marginBottom: '24px' }}>
            {project.longDescription}
          </p>

          {/* Highlights */}
          <div style={{ marginBottom: '24px' }}>
            <div style={{ fontSize: '0.78rem', fontWeight: 600, color: 'var(--text-muted)', marginBottom: '12px', letterSpacing: '0.08em', textTransform: 'uppercase' }}>
              KEY FEATURES
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
              {project.highlights.map(h => (
                <div key={h} style={{
                  padding: '10px 14px', borderRadius: '10px',
                  background: 'rgba(99,102,241,0.08)', border: '1px solid rgba(99,102,241,0.2)',
                  fontSize: '0.82rem', color: '#a5b4fc',
                  display: 'flex', alignItems: 'center', gap: '8px',
                }}>
                  <span style={{ color: '#6366f1' }}>✓</span> {h}
                </div>
              ))}
            </div>
          </div>

          {/* Tech */}
          <div style={{ marginBottom: '28px' }}>
            <div style={{ fontSize: '0.78rem', fontWeight: 600, color: 'var(--text-muted)', marginBottom: '10px', letterSpacing: '0.08em', textTransform: 'uppercase' }}>
              TECH STACK
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
              {project.tags.map(tag => (
                <span key={tag} className="skill-tag">{tag}</span>
              ))}
            </div>
          </div>

        </div>
      </motion.div>
    </motion.div>
  );
}

export default function ProjectsSection() {
  const [selected, setSelected] = useState(null);

  return (
    <section id="projects" className="section-padding" style={{ position: 'relative' }}>
      <div style={{
        position: 'absolute', bottom: '10%', right: '-5%',
        width: '450px', height: '450px', borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(34,211,238,0.06), transparent 70%)',
        pointerEvents: 'none',
      }} />

      <div className="container-custom">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          style={{ textAlign: 'center', marginBottom: '64px' }}
        >
          <div style={{
            fontSize: '0.75rem', fontWeight: 600, letterSpacing: '0.12em',
            color: 'var(--accent-primary)', textTransform: 'uppercase', marginBottom: '12px',
          }}>
            Featured Work
          </div>
          <h2 className="font-space" style={{
            fontSize: 'clamp(2rem, 4vw, 3rem)', fontWeight: 800,
            letterSpacing: '-0.02em', lineHeight: 1.15,
          }}>
            Projects that{' '}
            <span className="gradient-text">ship</span>
          </h2>
          <p style={{ color: 'var(--text-secondary)', marginTop: '16px', maxWidth: '500px', margin: '16px auto 0' }}>
            Click any card to explore details, tech stack, and key highlights.
          </p>
        </motion.div>

        {/* Grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
          gap: '24px',
        }}>
          {projects.map((project, i) => (
            <ProjectCard key={project.id} project={project} index={i} onClick={setSelected} />
          ))}
        </div>
      </div>

      {/* Modal */}
      <AnimatePresence>
        {selected && (
          <ProjectModal project={selected} onClose={() => setSelected(null)} />
        )}
      </AnimatePresence>
    </section>
  );
}
