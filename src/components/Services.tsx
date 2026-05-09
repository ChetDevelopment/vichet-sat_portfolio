'use client';

import { motion } from 'framer-motion';
import { Card, Section, SectionTitle } from './ui/Card';
import { Button } from './ui/Button';
import { services } from '@/lib/data';
import { Icons, IconName } from './ui/Icons';

export function Services() {
  return (
    <Section id="services">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle
          title="Services"
          subtitle="Professional services tailored to bring your ideas to life with modern web technologies."
        />

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, index) => {
            const IconComponent = Icons[service.icon as IconName];
            if (!IconComponent) return null;
            return (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
              >
                <Card className="h-full p-6 group" hover>
                  <div className="relative">
                    <motion.div
                      className="w-14 h-14 rounded-2xl bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300"
                      whileHover={{ rotate: 5 }}
                    >
                      <IconComponent className="w-7 h-7 gradient-text" />
                    </motion.div>

                    <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-secondary/10 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 -z-10 blur-xl" />

                    <h3 className="text-lg font-bold mb-2 group-hover:gradient-text transition-all duration-300">
                      {service.title}
                    </h3>
                    <p className="text-gray-400 text-sm leading-relaxed">
                      {service.description}
                    </p>

                    <motion.div
                      className="mt-4 flex items-center gap-2 text-primary-glow text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                      initial={{ x: -10 }}
                      whileHover={{ x: 0 }}
                    >
                      <span>Learn more</span>
                      <Icons.arrowRight className="w-4 h-4" />
                    </motion.div>
                  </div>
                </Card>
              </motion.div>
            );
          })}
        </div>

        <motion.div
          className="mt-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <Card className="p-8 md:p-12 text-center" hover={false}>
            <div className="max-w-3xl mx-auto">
              <motion.div
                className="w-16 h-16 mx-auto mb-6 rounded-2xl bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center"
                animate={{ rotate: [0, 5, -5, 0] }}
                transition={{ duration: 3, repeat: Infinity }}
              >
                <Icons.sparkles className="w-8 h-8 gradient-text" />
              </motion.div>

              <h3 className="text-2xl md:text-3xl font-bold mb-4">
                Have a project in mind?
              </h3>
              <p className="text-gray-400 mb-8 max-w-xl mx-auto">
                I'm always excited to work on new projects and collaborate with amazing people. Let's turn your vision into reality.
              </p>
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
              >
                <a href="#contact">
                  <Button size="lg">
                    <Icons.send className="w-5 h-5 mr-2" />
                    Let's Work Together
                  </Button>
                </a>
              </motion.div>
            </div>
          </Card>
        </motion.div>
      </div>
    </Section>
  );
}
