import { useEffect, useRef, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

export default function CustomCursor() {
  const cursorDot = useRef(null);
  const cursorRing = useRef(null);
  const [hovering, setHovering] = useState(false);
  const [visible, setVisible] = useState(false);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springConfig = { damping: 28, stiffness: 350, mass: 0.5 };
  const ringX = useSpring(mouseX, { damping: 20, stiffness: 200, mass: 0.8 });
  const ringY = useSpring(mouseY, { damping: 20, stiffness: 200, mass: 0.8 });

  useEffect(() => {
    const handleMove = (e) => {
      mouseX.set(e.clientX - 4);
      mouseY.set(e.clientY - 4);
      if (cursorDot.current) {
        cursorDot.current.style.left = `${e.clientX - 4}px`;
        cursorDot.current.style.top = `${e.clientY - 4}px`;
      }
      if (!visible) setVisible(true);
    };

    const handleOver = (e) => {
      const target = e.target;
      if (target.closest('a, button, [role="button"], .magnetic-btn, input, textarea')) {
        setHovering(true);
      } else {
        setHovering(false);
      }
    };

    const handleLeave = () => setVisible(false);

    window.addEventListener('mousemove', handleMove);
    window.addEventListener('mouseover', handleOver);
    document.documentElement.addEventListener('mouseleave', handleLeave);

    return () => {
      window.removeEventListener('mousemove', handleMove);
      window.removeEventListener('mouseover', handleOver);
      document.documentElement.removeEventListener('mouseleave', handleLeave);
    };
  }, [visible]);

  return (
    <>
      {/* Dot */}
      <div
        ref={cursorDot}
        className="cursor-dot"
        style={{
          opacity: visible ? 1 : 0,
          transform: hovering ? 'scale(2.5)' : 'scale(1)',
          background: hovering ? '#22d3ee' : '#6366f1',
          transition: 'transform 0.2s ease, background 0.2s ease, opacity 0.2s ease',
        }}
      />
      {/* Ring */}
      <motion.div
        className={`cursor-ring ${hovering ? 'hovering' : ''}`}
        style={{
          x: ringX,
          y: ringY,
          translateX: '-50%',
          translateY: '-50%',
          opacity: visible ? 1 : 0,
        }}
      />
    </>
  );
}
