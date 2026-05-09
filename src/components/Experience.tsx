'use client';

import { motion } from 'framer-motion';
import { Card, Section, SectionTitle } from './ui/Card';
import { education, workshops, softSkills } from '@/lib/data';
import { Icons, IconName } from './ui/Icons';

export function Experience() {
  return (
    <Section id="experience" gradient>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle
          title="Experience & Education"
          subtitle="My academic journey and continuous learning path in web development."
        />

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Education Timeline */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <div className="mb-8">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center">
                  <Icons.graduationCap className="w-5 h-5 gradient-text" />
                </div>
                <h3 className="text-2xl font-bold">Education</h3>
              </div>

              <Card className="p-6" hover>
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center flex-shrink-0">
                    <Icons.bookOpen className="w-6 h-6 gradient-text" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <h4 className="text-lg font-bold">{education.degree}</h4>
                        <p className="text-gray-400">{education.school}</p>
                      </div>
                      <Badge variant="primary">{education.period}</Badge>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-gray-500">
                      <Icons.mapPin className="w-4 h-4" />
                      <span>{education.location}</span>
                    </div>
                  </div>
                </div>
              </Card>
            </div>

            {/* Workshops */}
            <div>
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-secondary/20 to-accent/20 flex items-center justify-center">
                  <Icons.award className="w-5 h-5 gradient-text" />
                </div>
                <h3 className="text-2xl font-bold">Workshops & Training</h3>
              </div>

              <div className="space-y-4">
                {workshops.map((workshop, index) => {
                  const IconComponent = Icons[workshop.icon as IconName];
                  return (
                    <motion.div
                      key={workshop.title}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.05 }}
                    >
                      <Card className="p-4" hover>
                        <div className="flex items-start gap-4">
                          <div className="w-10 h-10 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center flex-shrink-0">
                            <IconComponent className="w-5 h-5 text-primary-glow" />
                          </div>
                          <div>
                            <h4 className="font-semibold mb-1">{workshop.title}</h4>
                            <p className="text-gray-400 text-sm">{workshop.description}</p>
                          </div>
                        </div>
                      </Card>
                    </motion.div>
                  );
                })}
              </div>
            </div>
          </motion.div>

          {/* Soft Skills */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <div className="mb-8">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-accent/20 to-primary/20 flex items-center justify-center">
                  <Icons.users className="w-5 h-5 gradient-text" />
                </div>
                <h3 className="text-2xl font-bold">Soft Skills</h3>
              </div>

              <div className="grid grid-cols-2 gap-4">
                {softSkills.map((skill, index) => (
                  <motion.div
                    key={skill}
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.05 }}
                  >
                    <Card className="p-4 text-center" hover>
                      <motion.div
                        className="w-10 h-10 mx-auto mb-3 rounded-xl bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center"
                        whileHover={{ scale: 1.1, rotate: 5 }}
                      >
                        <Icons.star className="w-5 h-5 gradient-text" />
                      </motion.div>
                      <p className="font-medium">{skill}</p>
                    </Card>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Additional Info Card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <Card className="p-6" hover>
                <div className="text-center">
                  <motion.div
                    className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center"
                    animate={{ rotate: [0, 360] }}
                    transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
                  >
                    <Icons.rocket className="w-8 h-8 gradient-text" />
                  </motion.div>
                  <h4 className="text-xl font-bold mb-2">Always Learning</h4>
                  <p className="text-gray-400 mb-4">
                    I'm constantly expanding my knowledge and staying up-to-date with the latest technologies and industry trends.
                  </p>
                  <div className="flex flex-wrap justify-center gap-2">
                    {['Online Courses', 'Technical Blogs', 'Open Source', 'Community Events'].map((item) => (
                      <span
                        key={item}
                        className="px-3 py-1 rounded-full text-xs bg-white/5 border border-white/10 text-gray-400"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              </Card>
            </motion.div>

            {/* Availability Card */}
            <motion.div
              className="mt-6"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
            >
              <Card className="p-6 gradient-border" hover={false}>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-green-500/20 flex items-center justify-center">
                    <div className="w-3 h-3 rounded-full bg-green-500 animate-pulse" />
                  </div>
                  <div>
                    <h4 className="font-bold mb-1">Available for Opportunities</h4>
                    <p className="text-gray-400 text-sm">
                      Open to internships, junior positions, and freelance projects
                    </p>
                  </div>
                </div>
              </Card>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </Section>
  );
}

function Badge({ variant, children }: { variant: string; children: React.ReactNode }) {
  return (
    <span className="px-3 py-1 rounded-full text-sm bg-primary/20 text-primary-glow border border-primary/30">
      {children}
    </span>
  );
}
