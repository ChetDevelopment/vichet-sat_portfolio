'use client';

import { motion } from 'framer-motion';
import { Card, Section, SectionTitle } from './ui/Card';
import { skills } from '@/lib/data';
import { Icons, IconName } from './ui/Icons';

const skillIcons: Record<string, IconName> = {
  HTML: 'code',
  CSS: 'layout',
  JavaScript: 'code',
  TypeScript: 'code',
  Vue: 'code',
  React: 'code',
  Tailwind: 'layout',
  Bootstrap: 'layout',
  PHP: 'server',
  Laravel: 'server',
  Node: 'server',
  Python: 'server',
  REST: 'server',
  MySQL: 'database',
  Redis: 'database',
  Docker: 'server',
  AWS: 'server',
  Git: 'code',
  GitHub: 'code',
  Figma: 'palette',
  Canva: 'palette',
  'UI/UX': 'palette',
  Jira: 'briefcase',
  Agile: 'briefcase',
};

const categoryIcons: Record<string, IconName> = {
  frontend: 'layout',
  backend: 'server',
  database: 'database',
  design: 'palette',
};

interface SkillBarProps {
  name: string;
  level: number;
  delay: number;
}

function SkillBar({ name, level, delay }: SkillBarProps) {
  const icon = skillIcons[name] || 'code';
  const IconComponent = Icons[icon];

  return (
    <motion.div
      className="space-y-2"
      initial={{ opacity: 0, x: -20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ delay, duration: 0.5 }}
    >
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <IconComponent className="w-4 h-4 text-gray-400" />
          <span className="text-gray-300 text-sm">{name}</span>
        </div>
        <span className="text-gray-500 text-sm">{level}%</span>
      </div>
      <div className="h-2 bg-white/5 rounded-full overflow-hidden">
        <motion.div
          className="h-full rounded-full animated-gradient"
          initial={{ width: 0 }}
          whileInView={{ width: `${level}%` }}
          viewport={{ once: true }}
          transition={{ delay: delay + 0.2, duration: 1, ease: 'easeOut' }}
        />
      </div>
    </motion.div>
  );
}

export function Skills() {
  const categories = [
    { key: 'frontend' as const, title: 'Frontend', description: 'Creating beautiful user interfaces' },
    { key: 'backend' as const, title: 'Backend', description: 'Building robust server-side applications' },
    { key: 'database' as const, title: 'Database & DevOps', description: 'Managing data and deployment' },
    { key: 'design' as const, title: 'Design & Productivity', description: 'Designing and collaborating effectively' },
  ];

  return (
    <Section id="skills">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle
          title="Skills & Technologies"
          subtitle="A comprehensive overview of my technical expertise and the tools I work with."
        />

        <div className="grid md:grid-cols-2 gap-6">
          {categories.map((category, categoryIndex) => {
            const CategoryIcon = Icons[categoryIcons[category.key]];
            const categorySkills = skills[category.key];

            return (
              <motion.div
                key={category.key}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: categoryIndex * 0.1 }}
              >
                <Card className="h-full p-6" hover>
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center">
                      <CategoryIcon className="w-6 h-6 gradient-text" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold">{category.title}</h3>
                      <p className="text-gray-400 text-sm">{category.description}</p>
                    </div>
                  </div>

                  <div className="space-y-4">
                    {categorySkills.map((skill, skillIndex) => (
                      <SkillBar
                        key={skill.name}
                        name={skill.name}
                        level={skill.level}
                        delay={categoryIndex * 0.1 + skillIndex * 0.05}
                      />
                    ))}
                  </div>
                </Card>
              </motion.div>
            );
          })}
        </div>

        {/* Additional skills tags */}
        <motion.div
          className="mt-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <Card className="p-6" hover={false}>
            <h3 className="text-lg font-semibold mb-4 text-center">Also experienced with</h3>
            <div className="flex flex-wrap justify-center gap-3">
              {[
                'RESTful APIs',
                'GraphQL',
                'WebSocket',
                'CI/CD',
                'Linux',
                'Nginx',
                'Vercel',
                'Netlify',
                'Postman',
                'VS Code',
                'Webpack',
                'Vite',
                'npm',
                'yarn',
                'pnpm',
              ].map((skill, index) => (
                <motion.span
                  key={skill}
                  className="px-4 py-2 rounded-lg glass text-sm text-gray-300"
                  whileHover={{ scale: 1.05, backgroundColor: 'rgba(255,255,255,0.1)' }}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.03 }}
                >
                  {skill}
                </motion.span>
              ))}
            </div>
          </Card>
        </motion.div>
      </div>
    </Section>
  );
}
