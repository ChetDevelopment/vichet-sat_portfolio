'use client';

import { motion } from 'framer-motion';
import { personalInfo, socialLinks, navLinks } from '@/lib/data';
import { Icons } from './ui/Icons';

export function Footer() {
  const currentYear = new Date().getFullYear();

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="relative border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          {/* Brand */}
          <div className="md:col-span-2">
            <motion.a
              href="#home"
              className="text-2xl font-bold gradient-text inline-block mb-4"
              whileHover={{ scale: 1.05 }}
            >
              {personalInfo.name}
            </motion.a>
            <p className="text-gray-400 mb-4 max-w-md">
              Full-Stack Web Developer passionate about building modern, scalable, and beautiful web applications.
            </p>
            <div className="flex gap-3">
              {[
                { name: 'GitHub', icon: Icons.github, href: socialLinks.github },
                { name: 'LinkedIn', icon: Icons.linkedin, href: socialLinks.linkedin },
                { name: 'Telegram', icon: Icons.send, href: socialLinks.telegram },
                { name: 'Facebook', icon: Icons.facebook, href: socialLinks.facebook },
              ].map((social) => (
                <motion.a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 rounded-lg text-gray-400 hover:text-white hover:bg-white/10 transition-all"
                  whileHover={{ scale: 1.1, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <social.icon className="w-5 h-5" />
                </motion.a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              {navLinks.map((link) => (
                <li key={link.name}>
                  <button
                    onClick={() => scrollToSection(link.href)}
                    className="text-gray-400 hover:text-white transition-colors text-sm"
                  >
                    {link.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold mb-4">Contact</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li className="flex items-center gap-2">
                <Icons.mail className="w-4 h-4" />
                {personalInfo.email}
              </li>
              <li className="flex items-center gap-2">
                <Icons.phone className="w-4 h-4" />
                {personalInfo.phone}
              </li>
              <li className="flex items-center gap-2">
                <Icons.mapPin className="w-4 h-4" />
                {personalInfo.location}
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-gray-500 text-sm">
            © {currentYear} {personalInfo.name}. All rights reserved.
          </p>
          <div className="flex items-center gap-4 text-sm text-gray-500">
            <span>Built with Next.js & Tailwind CSS</span>
            <span>•</span>
            <span>Deployed on Vercel</span>
          </div>
        </div>
      </div>

      {/* Back to top button */}
      <motion.button
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        className="fixed bottom-8 right-8 p-3 glass rounded-xl text-gray-400 hover:text-white hover:bg-white/10 transition-all z-40"
        whileHover={{ scale: 1.1, y: -2 }}
        whileTap={{ scale: 0.95 }}
        initial={{ opacity: 0, scale: 0 }}
        animate={{ opacity: 1, scale: 1 }}
      >
        <Icons.chevronDown className="w-5 h-5 rotate-180" />
      </motion.button>
    </footer>
  );
}
