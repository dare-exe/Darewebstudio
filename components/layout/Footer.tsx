'use client';

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { SITE_CONFIG } from '@/lib/constants';
import { FaInstagram, FaYoutube, FaTwitter, FaLinkedin } from 'react-icons/fa';

const footerSections = [
  {
    title: 'Company',
    links: [
      { label: 'About', href: '/about' },
      { label: 'Services', href: '/services' },
      { label: 'Portfolio', href: '/portfolio' },
      { label: 'Blog', href: '/blog' },
    ],
  },
  {
    title: 'Legal',
    links: [
      { label: 'Privacy Policy', href: '/privacy' },
      { label: 'Terms of Service', href: '/terms' },
      { label: 'Cookie Policy', href: '/privacy#cookies' },
      { label: 'Disclaimer', href: '/terms#disclaimer' },
    ],
  },
  {
    title: 'Resources',
    links: [
      { label: 'FAQ', href: '/faq' },
      { label: 'Contact', href: '/contact' },
      { label: 'Support', href: '/contact' },
      { label: 'Careers', href: '/careers' },
    ],
  },
];

const socialLinks = [
  { icon: FaInstagram, href: SITE_CONFIG.socials.instagram, label: 'Instagram' },
  { icon: FaYoutube, href: SITE_CONFIG.socials.youtube, label: 'YouTube' },
  { icon: FaTwitter, href: SITE_CONFIG.socials.twitter, label: 'Twitter' },
  { icon: FaLinkedin, href: SITE_CONFIG.socials.linkedin, label: 'LinkedIn' },
];

export const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <motion.footer
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="relative bg-gradient-to-b from-background to-background/50 border-t border-white/10"
    >
      <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 py-16">
        {/* Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          {/* Brand Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <Link href="/" className="text-2xl font-bold gradient-text mb-4 block">
              DARE
            </Link>
            <p className="text-foreground/60 text-sm">
              Premium web design for hospitality. Based in Kathmandu, Nepal.
            </p>
            <div className="flex gap-4 mt-4">
              {socialLinks.map((social) => (
                <motion.a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.2, color: '#8b5cf6' }}
                  className="text-foreground/60 hover:text-violet-500 transition-colors"
                  aria-label={social.label}
                >
                  <social.icon size={20} />
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* Footer Links */}
          {footerSections.map((section, idx) => (
            <motion.div
              key={section.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
            >
              <h3 className="font-semibold text-foreground mb-4">{section.title}</h3>
              <ul className="space-y-2">
                {section.links.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href}>
                      <motion.span
                        whileHover={{ x: 4, color: '#8b5cf6' }}
                        className="text-foreground/60 hover:text-violet-500 transition-colors text-sm"
                      >
                        {link.label}
                      </motion.span>
                    </Link>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        {/* Divider */}
        <div className="border-t border-white/10 mb-8" />

        {/* Bottom Section */}
        <div className="flex flex-col md:flex-row items-center justify-between">
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
            className="text-foreground/60 text-sm text-center md:text-left"
          >
            © {currentYear} Dare Web Studio. All rights reserved.
          </motion.p>
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="mt-4 md:mt-0"
          >
            <p className="text-foreground/60 text-sm">
              Crafted with ❤️ in{' '}
              <span className="text-violet-500 font-semibold">Kathmandu, Nepal</span>
            </p>
          </motion.div>
        </div>
      </div>
    </motion.footer>
  );
};
