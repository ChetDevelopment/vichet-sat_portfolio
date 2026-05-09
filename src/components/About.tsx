'use client';

import { motion } from 'framer-motion';
import { Card, Section, SectionTitle } from './ui/Card';
import { stats, personalInfo } from '@/lib/data';
import { Icons, IconName } from './ui/Icons';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5 },
  },
};

export function About() {
  return (
    <Section id="about" gradient>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle
          title="About Me"
          subtitle="Get to know more about my journey, passion, and what drives me as a developer."
        />

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Image/Visual */}
          <motion.div
            className="relative order-2 lg:order-1"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className="relative">
              {/* Background gradient */}
              <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-secondary/20 rounded-3xl blur-2xl" />
              
              {/* Main image container */}
              <motion.div
                className="relative glass rounded-3xl p-8 overflow-hidden"
                whileHover={{ scale: 1.02 }}
                transition={{ duration: 0.3 }}
              >
                {/* Decorative elements */}
                <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-br from-primary/10 to-transparent rounded-full blur-3xl" />
                <div className="absolute bottom-0 left-0 w-64 h-64 bg-gradient-to-tr from-secondary/10 to-transparent rounded-full blur-3xl" />

                {/* Content */}
                <div className="relative z-10">
                  <div className="flex items-center gap-4 mb-6">
                    <div className="w-20 h-20 rounded-2xl gradient-border flex items-center justify-center">
                      <Icons.user className="w-10 h-10 gradient-text" />
                    </div>
                    <div>
                      <h3 className="text-2xl font-bold">{personalInfo.name}</h3>
                      <p className="text-gray-400">{personalInfo.title}</p>
                    </div>
                  </div>

                  <p className="text-gray-300 leading-relaxed mb-6">
                    {personalInfo.bio}
                  </p>

                  <div className="flex flex-wrap gap-2">
                    {['Problem Solving', 'Team Collaboration', 'Agile Development', 'Modern Technologies', 'Continuous Learning'].map((focus) => (
                      <span
                        key={focus}
                        className="px-3 py-1 rounded-full text-sm bg-white/5 border border-white/10 text-gray-300"
                      >
                        {focus}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>

          {/* Stats */}
          <motion.div
            className="order-1 lg:order-2"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <motion.div
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="grid grid-cols-2 gap-4"
            >
              {stats.map((stat, index) => {
                const IconComponent = Icons[stat.icon as IconName];
                return (
                  <motion.div key={stat.label} variants={itemVariants}>
                    <Card className="text-center p-6" hover>
                      <motion.div
                        className="w-12 h-12 mx-auto mb-4 rounded-xl bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center"
                        whileHover={{ scale: 1.1, rotate: 5 }}
                        transition={{ duration: 0.3 }}
                      >
                        <IconComponent className="w-6 h-6 gradient-text" />
                      </motion.div>
                      <motion.div
                        className="text-3xl md:text-4xl font-bold gradient-text mb-2"
                        initial={{ opacity: 0, scale: 0.5 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: index * 0.1, type: 'spring' }}
                      >
                        {stat.value}
                      </motion.div>
                      <p className="text-gray-400 text-sm">{stat.label}</p>
                    </Card>
                  </motion.div>
                );
              })}
            </motion.div>

            {/* Additional info */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
              className="mt-8"
            >
              <Card className="p-6" hover>
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-primary/20 flex items-center justify-center flex-shrink-0">
                    <Icons.mapPin className="w-6 h-6 text-primary-glow" />
                  </div>
                  <div>
                    <h4 className="text-lg font-semibold mb-1">Based in {personalInfo.location}</h4>
                    <p className="text-gray-400 text-sm">
                      Currently studying at Passerelles Numériques Cambodia, building innovative web solutions and seeking exciting opportunities.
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
