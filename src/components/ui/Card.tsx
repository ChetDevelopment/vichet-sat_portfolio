'use client';

import { cn } from '@/lib/utils';
import { motion, HTMLMotionProps } from 'framer-motion';

interface CardProps extends HTMLMotionProps<'div'> {
  children: React.ReactNode;
  className?: string;
  hover?: boolean;
  gradient?: boolean;
}

export function Card({ children, className, hover = true, gradient = false, ...props }: CardProps) {
  return (
    <motion.div
      className={cn(
        'relative rounded-2xl p-6',
        gradient ? 'gradient-border' : 'glass-card',
        hover && 'transition-all duration-500 hover:scale-[1.02] hover:shadow-xl hover:shadow-primary/10',
        className
      )}
      whileHover={hover ? { y: -8 } : {}}
      transition={{ duration: 0.3 }}
      {...props}
    >
      {children}
    </motion.div>
  );
}

interface SectionProps {
  id?: string;
  className?: string;
  children: React.ReactNode;
  gradient?: boolean;
}

export function Section({ id, className, children, gradient = false }: SectionProps) {
  return (
    <section
      id={id}
      className={cn(
        'relative py-20 md:py-32',
        gradient && 'bg-gradient-to-b from-transparent via-primary/5 to-transparent',
        className
      )}
    >
      {children}
    </section>
  );
}

interface BadgeProps {
  children: React.ReactNode;
  variant?: 'primary' | 'secondary' | 'accent';
  className?: string;
}

export function Badge({ children, variant = 'primary', className }: BadgeProps) {
  const variants = {
    primary: 'bg-primary/20 text-primary-glow border-primary/30',
    secondary: 'bg-secondary/20 text-secondary-glow border-secondary/30',
    accent: 'bg-accent/20 text-accent-glow border-accent/30',
  };
  
  return (
    <span className={cn(
      'inline-flex items-center px-3 py-1 rounded-full text-sm font-medium border',
      variants[variant],
      className
    )}>
      {children}
    </span>
  );
}

interface SectionTitleProps {
  title: string;
  subtitle?: string;
  align?: 'left' | 'center' | 'right';
}

export function SectionTitle({ title, subtitle, align = 'center' }: SectionTitleProps) {
  const alignments = {
    left: 'text-left items-start',
    center: 'text-center items-center',
    right: 'text-right items-end',
  };
  
  return (
    <div className={cn('flex flex-col mb-16', alignments[align])}>
      <motion.h2
        className="text-4xl md:text-5xl font-bold mb-4"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
      >
        <span className="gradient-text">{title}</span>
      </motion.h2>
      {subtitle && (
        <motion.p
          className="text-lg text-gray-400 max-w-2xl"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          {subtitle}
        </motion.p>
      )}
    </div>
  );
}
