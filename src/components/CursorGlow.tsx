'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

export function CursorGlow() {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isHovering, setIsHovering] = useState(false);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setPosition({ x: e.clientX, y: e.clientY });
    };

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (
        target.tagName === 'A' ||
        target.tagName === 'BUTTON' ||
        target.closest('a') ||
        target.closest('button') ||
        target.classList.contains('cursor-pointer')
      ) {
        setIsHovering(true);
      } else {
        setIsHovering(false);
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseover', handleMouseOver);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseover', handleMouseOver);
    };
  }, []);

  return (
    <>
      {/* Main cursor glow */}
      <motion.div
        className="fixed w-96 h-96 rounded-full pointer-events-none z-[9999] mix-blend-screen"
        animate={{
          x: position.x - 192,
          y: position.y - 192,
          scale: isHovering ? 1.2 : 1,
          opacity: isHovering ? 0.15 : 0.08,
        }}
        transition={{
          type: 'spring',
          stiffness: 150,
          damping: 20,
          mass: 0.1,
        }}
        style={{
          background: 'radial-gradient(circle, rgba(59,130,246,0.3) 0%, rgba(168,85,247,0.2) 50%, rgba(6,182,212,0.1) 100%)',
          filter: 'blur(40px)',
        }}
      />

      {/* Small cursor dot */}
      <motion.div
        className="fixed w-4 h-4 rounded-full pointer-events-none z-[10000]"
        animate={{
          x: position.x - 8,
          y: position.y - 8,
          scale: isHovering ? 1.5 : 1,
        }}
        transition={{
          type: 'spring',
          stiffness: 500,
          damping: 28,
          mass: 0.5,
        }}
        style={{
          background: 'linear-gradient(135deg, #60a5fa, #c084fc)',
          boxShadow: '0 0 20px rgba(59, 130, 246, 0.5)',
        }}
      />

      {/* Outer ring */}
      <motion.div
        className="fixed w-8 h-8 rounded-full pointer-events-none z-[9998] border-2 border-white/30"
        animate={{
          x: position.x - 16,
          y: position.y - 16,
          scale: isHovering ? 0.8 : 1,
          opacity: isHovering ? 0.5 : 0.3,
        }}
        transition={{
          type: 'spring',
          stiffness: 300,
          damping: 30,
        }}
      />
    </>
  );
}
